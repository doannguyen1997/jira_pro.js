// ==UserScript==
// @name         Jira Tool Pro (Direct DOM Scanner)
// @namespace    http://tampermonkey.net/
// @version      7.95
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
(function (_0x45eb7f, _0x2af640) {
    const _0x1db2d0 = _0x3888;
    const _0x32bbbf = _0x45eb7f();
    while (!![]) {
        try {
            const _0x57e316 = -parseInt(_0x1db2d0(0x410)) / 0x1 * (-parseInt(_0x1db2d0(0x332)) / 0x2) + -parseInt(_0x1db2d0(0x2d8)) / 0x3 + parseInt(_0x1db2d0(0x3d8)) / 0x4 + -parseInt(_0x1db2d0(0x16c)) / 0x5 * (parseInt(_0x1db2d0(0x422)) / 0x6) + parseInt(_0x1db2d0(0x36c)) / 0x7 + -parseInt(_0x1db2d0(0x1f1)) / 0x8 + parseInt(_0x1db2d0(0x354)) / 0x9 * (-parseInt(_0x1db2d0(0x1c2)) / 0xa);
            if (_0x57e316 === _0x2af640) {
                break;
            } else {
                _0x32bbbf['push'](_0x32bbbf['shift']());
            }
        } catch (_0x49647f) {
            _0x32bbbf['push'](_0x32bbbf['shift']());
        }
    }
}(_0x3057, 0x3fb9f));
function _0x3888(_0x1802d0, _0x456e94) {
    _0x1802d0 = _0x1802d0 - 0x10a;
    const _0x305786 = _0x3057();
    let _0x388843 = _0x305786[_0x1802d0];
    return _0x388843;
}
(function () {
    'use strict';
    const _0xd1e6d3 = _0x3888;
    function _0x307098(_0x3c0517) {
        const _0x3e2963 = _0x3888;
        return (_0x3c0517 || '')[_0x3e2963(0x336)](/\s*[-–—]\s+(?:[^-–—]*\bservice|professional standard|xo[\s-]*editing)\b.*$/i, '')['trim']();
    }
    function _0x253485() {
        const _0x3abe52 = _0x3888;
        let _0x370268 = document[_0x3abe52(0x2ce)](_0x3abe52(0x265));
        if (_0x370268['length'] === 0x0)
            return;
        let _0x242050 = [];
        let _0x16bef4 = Date[_0x3abe52(0x340)]();
        _0x370268['forEach'](_0x28f8d7 => {
            const _0x5de756 = _0x3abe52;
            let _0x394785 = _0x28f8d7[_0x5de756(0x169)](_0x5de756(0x317));
            let _0x440ff4 = _0x28f8d7[_0x5de756(0x169)](_0x5de756(0x17b));
            let _0x542fa3 = _0x28f8d7[_0x5de756(0x169)]('.customfield_10602');
            let _0x2effd2 = _0x28f8d7[_0x5de756(0x169)]('.customfield_10800');
            let _0x5d0bf5 = _0x28f8d7[_0x5de756(0x169)](_0x5de756(0x1e6));
            if (_0x394785 && _0x5d0bf5) {
                let _0x2be106 = _0x394785['innerText'][_0x5de756(0x294)]();
                let _0x21e7a2 = _0x440ff4 ? _0x307098(_0x440ff4['innerText']) : '';
                let _0xa24053 = _0x542fa3 ? _0x542fa3[_0x5de756(0x372)][_0x5de756(0x294)]() : '';
                let _0x17a49f = _0x2effd2 ? _0x2effd2[_0x5de756(0x372)][_0x5de756(0x294)]() : '';
                let _0x1b89a9 = _0x5d0bf5[_0x5de756(0x375)](_0x5de756(0x3b6));
                if (_0x1b89a9) {
                    let _0x2bc868 = new Date(_0x1b89a9)['getTime']();
                    let _0x2e2b56 = Math['floor']((_0x2bc868 - _0x16bef4) / 0xea60);
                    _0x242050['push']({
                        'key': _0x2be106,
                        'tag': _0xa24053,
                        'summary': _0x21e7a2,
                        'operator': _0x17a49f,
                        'deadlineMs': _0x2bc868,
                        'diffMins': _0x2e2b56
                    });
                }
            }
        });
        if (_0x242050[_0x3abe52(0x37c)] > 0x0) {
            window[_0x3abe52(0x2fc)][_0x3abe52(0x145)]({
                'type': _0x3abe52(0x3ba),
                'tasks': _0x242050
            }, '*');
            if (_0x4c0cf2) {
                clearInterval(_0x4c0cf2);
                _0x4c0cf2 = null;
            }
        }
    }
    let _0x4c0cf2 = setInterval(_0x253485, 0x7d0);
    _0x253485();
    setTimeout(() => {
        if (_0x4c0cf2) {
            clearInterval(_0x4c0cf2);
            _0x4c0cf2 = null;
        }
    }, 0x4e20);
    setInterval(_0x253485, 0x4e20);
    if (window !== window[_0xd1e6d3(0x2fc)])
        return;
    let _0x232048 = 0x0;
    let _0x4f2272 = 0x0;
    let _0x2c276c = null;
    let _0x1391b5 = ![];
    let _0x11c837 = null;
    let _0x1b5202 = {
        'position': _0xd1e6d3(0x29b),
        'scale': 0x1,
        'alwaysExpand': ![],
        'theme': _0xd1e6d3(0x3a2),
        'view': 'bar',
        'crop': _0xd1e6d3(0x431),
        'motion': _0xd1e6d3(0x284),
        'fun': 'on',
        'pet': _0xd1e6d3(0x4bd)
    };
    window['addEventListener'](_0xd1e6d3(0x280), _0x311984 => {
        const _0x347972 = _0xd1e6d3;
        if (_0x311984[_0x347972(0x2ad)] === _0x347972(0x4ae) && _0x311984[_0x347972(0x349)]) {
            try {
                _0x1b5202 = {
                    ..._0x1b5202,
                    ...JSON[_0x347972(0x3ec)](_0x311984[_0x347972(0x349)])
                };
                const _0x382f50 = document[_0x347972(0x1d2)](_0x347972(0x35c));
                if (_0x382f50)
                    _0x505b39(_0x382f50);
            } catch (_0x194451) {
            }
        }
    });
    let _0x52f410 = null;
    let _0x5cb921 = null;
    let _0x42836d = null;
    let _0x5f01e9 = null;
    let _0x49ded6 = null;
    let _0x415bfb = null;
    let _0x45abbb = null;
    let _0xdfc586 = null;
    let _0x40a22c = ![];
    let _0x26ca2c = _0xd1e6d3(0x4ca);
    let _0x8da9ee = 'Unassigned';
    let _0x51c620 = '';
    let _0xfe23d1 = location[_0xd1e6d3(0x369)];
    let _0x176e59 = 0x0;
    let _0x234423 = ![];
    let _0x100846 = {
        'emoji': null,
        'url': null
    };
    let _0x202afc = {};
    let _0x3d69aa = [];
    let _0x1073a6 = ![];
    let _0x3f52d6 = {
        'green': !![],
        'yellow': !![],
        'orange': !![],
        'red': !![]
    };
    window[_0xd1e6d3(0x3f0)](_0xd1e6d3(0x33f), _0xbc6596 => {
        const _0x17eede = _0xd1e6d3;
        if (_0xbc6596[_0x17eede(0x3da)] && _0xbc6596[_0x17eede(0x3da)][_0x17eede(0x11b)] === 'JIRA_DOM_SCRAPED_TASKS') {
            let _0x4f80cf = _0xbc6596[_0x17eede(0x3da)][_0x17eede(0x292)];
            let _0x3dba9e = Date[_0x17eede(0x340)]();
            _0x4f80cf['forEach'](_0x457d2f => {
                const _0x194d73 = _0x17eede;
                if (_0x457d2f[_0x194d73(0x11c)] !== null && _0x457d2f[_0x194d73(0x11c)] > 0x0 && _0x457d2f[_0x194d73(0x11c)] <= 0x3c) {
                    let _0x214279 = _0x457d2f[_0x194d73(0x11c)] <= 0x14 ? 0x3 : 0x1;
                    let _0x4c0607 = _0x202afc[_0x457d2f[_0x194d73(0x2ad)]] || 0x0;
                    if (_0x4c0607 !== _0x214279) {
                        _0x202afc[_0x457d2f[_0x194d73(0x2ad)]] = _0x214279;
                        const _0x4c5090 = _0x194d73(0x277)[_0x194d73(0x256)](_0x457d2f[_0x194d73(0x2ad)], _0x194d73(0x13e))[_0x194d73(0x256)](_0x214279);
                        const _0x4b135f = localStorage[_0x194d73(0x286)](_0x4c5090);
                        if (!_0x4b135f || _0x3dba9e - parseInt(_0x4b135f) > 0x36ee80) {
                            localStorage[_0x194d73(0x1a5)](_0x4c5090, _0x3dba9e['toString']());
                            let _0x202c2a = _0x457d2f[_0x194d73(0x11c)] <= 0x1e ? '🔴' : '🟡';
                            GM_notification({
                                'title': ''['concat'](_0x202c2a, _0x194d73(0x424))[_0x194d73(0x256)](_0x457d2f[_0x194d73(0x2ad)], ':\x20')[_0x194d73(0x256)](_0x457d2f[_0x194d73(0x11c)], 'm\x20left!'),
                                'text': _0x194d73(0x32c)[_0x194d73(0x256)](_0x457d2f[_0x194d73(0x2ac)], ']\x20')[_0x194d73(0x256)](_0x457d2f[_0x194d73(0x405)]),
                                'timeout': 0x2710
                            });
                        }
                    }
                }
            });
            _0x4f80cf[_0x17eede(0x2a1)]((_0xe06713, _0x352377) => _0xe06713[_0x17eede(0x11c)] - _0x352377['diffMins']);
            _0x3d69aa = _0x4f80cf;
            if (location['pathname'][_0x17eede(0x141)](_0x17eede(0x388))) {
                _0x1a9e35(Date[_0x17eede(0x340)]());
            }
        }
    });
    function _0x505b39(_0x573b5a) {
        const _0x193d5a = _0xd1e6d3;
        if (!_0x573b5a)
            return;
        if (_0x1b5202[_0x193d5a(0x399)] === _0x193d5a(0x386)) {
            _0x573b5a['style'][_0x193d5a(0x29b)] = _0x193d5a(0x1de);
            _0x573b5a[_0x193d5a(0x4d6)][_0x193d5a(0x386)] = _0x193d5a(0x178);
            _0x573b5a[_0x193d5a(0x4d6)]['transformOrigin'] = _0x193d5a(0x343);
        } else {
            _0x573b5a[_0x193d5a(0x4d6)][_0x193d5a(0x386)] = _0x193d5a(0x1de);
            _0x573b5a[_0x193d5a(0x4d6)][_0x193d5a(0x29b)] = _0x193d5a(0x178);
            _0x573b5a['style']['transformOrigin'] = 'bottom\x20right';
        }
        _0x573b5a['style'][_0x193d5a(0x30e)] = 'scale('[_0x193d5a(0x256)](_0x1b5202['scale'], ')');
        _0x573b5a['classList']['remove'](_0x193d5a(0x3fa), 'theme-iridescent');
        if (_0x1b5202[_0x193d5a(0x18d)] === 'liquid') {
            _0x573b5a[_0x193d5a(0x17f)]['add'](_0x193d5a(0x3fa));
        } else if (_0x1b5202['theme'] === _0x193d5a(0x11a)) {
            _0x573b5a[_0x193d5a(0x17f)][_0x193d5a(0x2b2)](_0x193d5a(0x1eb));
        }
        if (_0x5f234e) {
            const _0x36a0ba = _0x5f234e[_0x193d5a(0x1d2)]('mr-settings-popup');
            if (_0x36a0ba) {
                if (_0x1b5202['position'] === _0x193d5a(0x386)) {
                    _0x36a0ba[_0x193d5a(0x4d6)]['right'] = _0x193d5a(0x1de);
                    _0x36a0ba[_0x193d5a(0x4d6)]['left'] = '0';
                } else {
                    _0x36a0ba[_0x193d5a(0x4d6)]['left'] = 'auto';
                    _0x36a0ba[_0x193d5a(0x4d6)][_0x193d5a(0x29b)] = '0';
                }
            }
        }
        const _0x46b7c4 = _0x5f234e && _0x5f234e[_0x193d5a(0x1d2)](_0x193d5a(0x4b9));
        if (_0x46b7c4) {
            _0x46b7c4['style'][_0x193d5a(0x386)] = _0x1b5202[_0x193d5a(0x399)] === _0x193d5a(0x386) ? '0' : _0x193d5a(0x1de);
            _0x46b7c4[_0x193d5a(0x4d6)]['right'] = _0x1b5202[_0x193d5a(0x399)] === _0x193d5a(0x386) ? _0x193d5a(0x1de) : '0';
        }
        if (_0x5f234e) {
            const _0x48950 = _0x5f234e[_0x193d5a(0x169)](_0x193d5a(0x4c0));
            if (_0x48950) {
                if (_0x1b5202['alwaysExpand']) {
                    _0x48950['classList'][_0x193d5a(0x2b2)](_0x193d5a(0x29c));
                    if (_0x4306ee) {
                        clearTimeout(_0x4306ee);
                        _0x4306ee = null;
                    }
                } else {
                    _0x48950['classList'][_0x193d5a(0x4b1)]('zoomed');
                }
                const _0x3748e8 = _0x5f234e['querySelector'](_0x193d5a(0x136));
                if (_0x3748e8)
                    _0x3748e8[_0x193d5a(0x3b8)] = _0x1b5202[_0x193d5a(0x1a4)] ? _0x193d5a(0x3df) : _0x193d5a(0x16e);
            }
        }
    }
    async function _0xa651f9(_0x24e7e7) {
        const _0x1bf652 = _0xd1e6d3;
        try {
            const _0x237d51 = localStorage[_0x1bf652(0x286)](_0x1bf652(0x4ae));
            if (_0x237d51) {
                _0x1b5202 = {
                    ..._0x1b5202,
                    ...JSON[_0x1bf652(0x3ec)](_0x237d51)
                };
                const _0x218d45 = document[_0x1bf652(0x1d2)]('mervyn-shadow-host');
                if (_0x218d45)
                    _0x505b39(_0x218d45);
            }
        } catch (_0x31589c) {
        }
        try {
            const _0x410457 = await fetch('/rest/api/3/user/properties/jiratool_settings?accountId='[_0x1bf652(0x256)](_0x24e7e7), { 'headers': { 'Accept': 'application/json' } });
            if (_0x410457['ok']) {
                const _0x4d7a05 = await _0x410457[_0x1bf652(0x33a)]();
                if (_0x4d7a05 && _0x4d7a05['value']) {
                    _0x1b5202 = {
                        ..._0x1b5202,
                        ..._0x4d7a05[_0x1bf652(0x10c)]
                    };
                    localStorage[_0x1bf652(0x1a5)](_0x1bf652(0x4ae), JSON[_0x1bf652(0x273)](_0x1b5202));
                    const _0x5b6123 = document[_0x1bf652(0x1d2)]('mervyn-shadow-host');
                    if (_0x5b6123)
                        _0x505b39(_0x5b6123);
                }
            }
        } catch (_0x525f41) {
        }
    }
    async function _0xb67ea0(_0x33c9f2) {
        const _0x31699d = _0xd1e6d3;
        _0x1b5202 = {
            ..._0x1b5202,
            ..._0x33c9f2
        };
        localStorage[_0x31699d(0x1a5)](_0x31699d(0x4ae), JSON[_0x31699d(0x273)](_0x1b5202));
        const _0x535afd = document[_0x31699d(0x1d2)]('mervyn-shadow-host');
        if (_0x535afd)
            _0x505b39(_0x535afd);
        if (_0x11c837) {
            try {
                await fetch(_0x31699d(0x4d3)[_0x31699d(0x256)](_0x11c837), {
                    'method': _0x31699d(0x411),
                    'headers': {
                        'Accept': 'application/json',
                        'Content-Type': _0x31699d(0x1fc)
                    },
                    'body': JSON[_0x31699d(0x273)](_0x1b5202)
                });
                _0x314e81(_0x31699d(0x3fc));
            } catch (_0x24bf48) {
                _0x314e81(_0x31699d(0x262));
            }
        }
    }
    function _0x2bca9c(_0x5cf3c9) {
        const _0x58018c = _0xd1e6d3;
        if (!_0x5cf3c9)
            return null;
        return _0x5cf3c9['normalize'](_0x58018c(0x390))[_0x58018c(0x336)](/\xA0/g, '\x20')[_0x58018c(0x336)](/[\u200B-\u200D\uFEFF]/g, '')[_0x58018c(0x336)](/[<>:"\/\\|?*]/g, '')[_0x58018c(0x336)](/\s+/g, '\x20')[_0x58018c(0x294)]()['replace'](/\.+$/, '');
    }
    function _0x4bba1a() {
        const _0x27d61a = _0xd1e6d3;
        const _0x4103b5 = new Date();
        const _0xba3e2f = new Date(_0x4103b5[_0x27d61a(0x368)](_0x27d61a(0x243), { 'timeZone': _0x27d61a(0x402) }));
        const _0x3c3396 = new Date(_0x4103b5[_0x27d61a(0x368)](_0x27d61a(0x243), { 'timeZone': 'UTC' }));
        return Math[_0x27d61a(0x198)]((_0xba3e2f[_0x27d61a(0x1a7)]() - _0x3c3396[_0x27d61a(0x1a7)]()) / 0x36ee80);
    }
    function _0x242a99() {
        const _0x175c61 = _0xd1e6d3;
        const _0x430a2a = new Date();
        const _0x53f93b = _0x4bba1a() === 0x2;
        const _0x36b78d = new Date(_0x430a2a[_0x175c61(0x368)]('en-US', { 'timeZone': _0x175c61(0x402) }));
        const _0x2c7648 = _0x36b78d['getHours']() + _0x36b78d['getMinutes']() / 0x3c + _0x36b78d['getSeconds']() / 0xe10;
        let _0x472224 = '';
        let _0x5962b1 = 0x0, _0x27188d = 0x0, _0x30d4ad = 0x0;
        if (_0x53f93b) {
            if (_0x2c7648 >= 1.5 && _0x2c7648 < 9.5) {
                _0x472224 = _0x175c61(0x364);
                _0x5962b1 = 1.5;
                _0x27188d = 9.5;
                _0x30d4ad = 0x8;
            } else if (_0x2c7648 >= 9.5 && _0x2c7648 < 0x11) {
                _0x472224 = _0x175c61(0x149);
                _0x5962b1 = 9.5;
                _0x27188d = 0x11;
                _0x30d4ad = 7.5;
            } else {
                _0x472224 = '17:00-01:30';
                _0x5962b1 = 0x11;
                _0x27188d = 25.5;
                _0x30d4ad = 8.5;
            }
        } else {
            if (_0x2c7648 >= 0.5 && _0x2c7648 < 8.5) {
                _0x472224 = _0x175c61(0x20c);
                _0x5962b1 = 0.5;
                _0x27188d = 8.5;
                _0x30d4ad = 0x8;
            } else if (_0x2c7648 >= 8.5 && _0x2c7648 < 0x10) {
                _0x472224 = _0x175c61(0x2d4);
                _0x5962b1 = 8.5;
                _0x27188d = 0x10;
                _0x30d4ad = 7.5;
            } else {
                _0x472224 = _0x175c61(0x13a);
                _0x5962b1 = 0x10;
                _0x27188d = 24.5;
                _0x30d4ad = 8.5;
            }
        }
        let _0x4a1ed0 = _0x2c7648;
        if (_0x5962b1 >= 0x10 && _0x2c7648 < 0x10)
            _0x4a1ed0 = _0x2c7648 + 0x18;
        let _0x515c0b = _0x27188d - _0x4a1ed0;
        let _0xcfd77c = (_0x4a1ed0 - _0x5962b1) / _0x30d4ad * 0x64;
        let _0xe2fd0c = Math[_0x175c61(0x297)](_0x515c0b);
        let _0x382b55 = Math[_0x175c61(0x297)]((_0x515c0b - _0xe2fd0c) * 0x3c);
        return {
            'label': _0x472224,
            'remain': ''[_0x175c61(0x256)](_0xe2fd0c, 'h\x20')[_0x175c61(0x256)](_0x382b55, 'm'),
            'pct': Math[_0x175c61(0x4b3)](0x64, Math[_0x175c61(0x24a)](0x0, _0xcfd77c))
        };
    }
    function _0x33131b(_0x4c6498) {
        const _0x1ed60b = _0xd1e6d3;
        const _0x2ee455 = new Intl['DateTimeFormat'](_0x1ed60b(0x407), {
            'timeZone': _0x1ed60b(0x402),
            'hour12': ![],
            'year': 'numeric',
            'month': _0x1ed60b(0x268),
            'day': _0x1ed60b(0x268),
            'hour': _0x1ed60b(0x268),
            'minute': _0x1ed60b(0x268)
        });
        const _0x3b9cf3 = _0x2ee455[_0x1ed60b(0x29a)](_0x4c6498);
        let _0x1bf08d = {};
        _0x3b9cf3[_0x1ed60b(0x356)](_0x457c84 => _0x1bf08d[_0x457c84[_0x1ed60b(0x11b)]] = _0x457c84[_0x1ed60b(0x10c)]);
        return _0x1bf08d;
    }
    function _0x2a7987(_0x55c81b) {
        const _0x53d8a9 = _0xd1e6d3;
        if (!_0x55c81b || _0x55c81b === _0x53d8a9(0x4ca))
            return 'Unassigned';
        const _0x2c1734 = String(_0x55c81b)[_0x53d8a9(0x34e)](/\(([^)]+)\)/);
        return _0x2c1734 ? _0x2c1734[0x1]['trim']() : String(_0x55c81b)[_0x53d8a9(0x14c)]('\x20')[0x0][_0x53d8a9(0x294)]();
    }
    function _0x57073d(_0x2c5156, _0xb17edb) {
        const _0x2d71bb = _0xd1e6d3;
        let _0x1548f9 = (_0xb17edb || '')[_0x2d71bb(0x23e)]();
        let _0x340380 = _0x2d71bb(0x110);
        if (_0x1548f9['includes'](_0x2d71bb(0x4ba)))
            _0x340380 = _0x2d71bb(0x2d6);
        else if (_0x1548f9[_0x2d71bb(0x141)](_0x2d71bb(0x39f)))
            _0x340380 = _0x2d71bb(0x235);
        else if (_0x1548f9[_0x2d71bb(0x141)](_0x2d71bb(0x39d)))
            _0x340380 = _0x2d71bb(0x3e2);
        if (_0x340380 === _0x2d71bb(0x235)) {
            if (_0x2c5156 > 0x78)
                return {
                    'bg': _0x2d71bb(0x270),
                    'color': '#ffffff',
                    'icon': '🟩'
                };
            if (_0x2c5156 > 0x3c)
                return {
                    'bg': '#FFC400',
                    'color': '#172B4D',
                    'icon': '🟨'
                };
            if (_0x2c5156 > 0x1e)
                return {
                    'bg': _0x2d71bb(0x303),
                    'color': _0x2d71bb(0x318),
                    'icon': '🟧'
                };
            return {
                'bg': '#DE350B',
                'color': _0x2d71bb(0x26b),
                'icon': '🟥'
            };
        } else if (_0x340380 === 'heart') {
            if (_0x2c5156 > 0x78)
                return {
                    'bg': _0x2d71bb(0x270),
                    'color': _0x2d71bb(0x26b),
                    'icon': '💚'
                };
            if (_0x2c5156 > 0x3c)
                return {
                    'bg': _0x2d71bb(0x2a4),
                    'color': _0x2d71bb(0x318),
                    'icon': '💛'
                };
            if (_0x2c5156 > 0x1e)
                return {
                    'bg': _0x2d71bb(0x303),
                    'color': '#172B4D',
                    'icon': '🧡'
                };
            return {
                'bg': _0x2d71bb(0x15c),
                'color': '#ffffff',
                'icon': '❤️'
            };
        } else if (_0x340380 === _0x2d71bb(0x3e2)) {
            let _0x480958 = _0x2d71bb(0x15c), _0x178b9a = _0x2d71bb(0x26b);
            if (_0x2c5156 > 0x78)
                _0x480958 = _0x2d71bb(0x270);
            else if (_0x2c5156 > 0x3c) {
                _0x480958 = _0x2d71bb(0x2a4);
                _0x178b9a = _0x2d71bb(0x318);
            } else if (_0x2c5156 > 0x1e) {
                _0x480958 = _0x2d71bb(0x303);
                _0x178b9a = _0x2d71bb(0x318);
            }
            return {
                'bg': _0x480958,
                'color': _0x178b9a,
                'icon': '❕'
            };
        } else {
            if (_0x2c5156 > 0x78)
                return {
                    'bg': _0x2d71bb(0x270),
                    'color': _0x2d71bb(0x26b),
                    'icon': '🟢'
                };
            if (_0x2c5156 > 0x3c)
                return {
                    'bg': '#FFC400',
                    'color': '#172B4D',
                    'icon': '🟡'
                };
            if (_0x2c5156 > 0x1e)
                return {
                    'bg': _0x2d71bb(0x303),
                    'color': _0x2d71bb(0x318),
                    'icon': '🟠'
                };
            return {
                'bg': '#DE350B',
                'color': _0x2d71bb(0x26b),
                'icon': '🔴'
            };
        }
    }
    function _0x4ee990(_0x579b8c) {
        const _0x28f22e = _0xd1e6d3;
        if (_0x579b8c === 0x0)
            return '0m';
        let _0x1cf0b7 = _0x579b8c < 0x0 ? '-' : '';
        let _0x221c1c = Math[_0x28f22e(0x10a)](_0x579b8c);
        let _0x615557 = Math[_0x28f22e(0x297)](_0x221c1c / 0x3c);
        let _0x1f8d34 = _0x221c1c % 0x3c;
        return _0x1cf0b7 + (_0x615557 > 0x0 ? ''[_0x28f22e(0x256)](_0x615557, 'h\x20') : '') + ''[_0x28f22e(0x256)](_0x1f8d34, 'm');
    }
    const _0x36c9b2 = {
        'green': {
            'light': {
                'bg': _0xd1e6d3(0x2bd),
                'color': _0xd1e6d3(0x3b4)
            },
            'dark': {
                'bg': _0xd1e6d3(0x156),
                'color': _0xd1e6d3(0x21a)
            },
            'accent': _0xd1e6d3(0x14f),
            'icon': '🟢',
            'label': 'Còn\x20nhiều\x20thời\x20gian'
        },
        'yellow': {
            'light': {
                'bg': _0xd1e6d3(0x250),
                'color': _0xd1e6d3(0x44e)
            },
            'dark': {
                'bg': '#3B331A',
                'color': _0xd1e6d3(0x3aa)
            },
            'accent': _0xd1e6d3(0x165),
            'icon': '🟡',
            'label': _0xd1e6d3(0x4a9)
        },
        'orange': {
            'light': {
                'bg': _0xd1e6d3(0x188),
                'color': _0xd1e6d3(0x224)
            },
            'dark': {
                'bg': '#3B2A1A',
                'color': _0xd1e6d3(0x246)
            },
            'accent': '#F97316',
            'icon': '🟠',
            'label': _0xd1e6d3(0x2d5)
        },
        'red': {
            'light': {
                'bg': _0xd1e6d3(0x189),
                'color': _0xd1e6d3(0x2f1)
            },
            'dark': {
                'bg': '#3B1F1F',
                'color': '#FCA5A5'
            },
            'accent': _0xd1e6d3(0x226),
            'icon': '🔴',
            'label': 'Dưới\x2030\x20phút\x20/\x20Quá\x20hạn'
        }
    };
    function _0x106c15(_0x463e1c) {
        const _0xe1b0f7 = _0xd1e6d3;
        const _0x858408 = _0x463e1c < 0x0 ? 0x0 : _0x463e1c;
        if (_0x858408 > 0x78)
            return _0xe1b0f7(0x29d);
        if (_0x858408 > 0x3c)
            return _0xe1b0f7(0x4c5);
        if (_0x858408 > 0x1e)
            return _0xe1b0f7(0x1a3);
        return _0xe1b0f7(0x2cf);
    }
    function _0x1cceb4(_0x377aa9) {
        const _0x4c371d = _0xd1e6d3;
        const _0x5775b6 = _0x106c15(_0x377aa9);
        const _0x5cd365 = !!(_0x5f234e && _0x5f234e['host'] && _0x5f234e['host'][_0x4c371d(0x17f)][_0x4c371d(0x472)](_0x4c371d(0x3c2)));
        const _0x492825 = _0x36c9b2[_0x5775b6];
        const _0x2ea513 = _0x5cd365 ? _0x492825[_0x4c371d(0x208)] : _0x492825[_0x4c371d(0x48d)];
        return {
            'bg': _0x2ea513['bg'],
            'color': _0x2ea513[_0x4c371d(0x23d)],
            'accent': _0x492825['accent'],
            'icon': _0x492825[_0x4c371d(0x1f6)],
            'tier': _0x5775b6
        };
    }
    function _0x103839() {
        const _0x43aa6f = _0xd1e6d3;
        if (!_0x5f234e)
            return;
        const _0x1c6c08 = _0x5f234e['getElementById'](_0x43aa6f(0x15e));
        if (!_0x1c6c08)
            return;
        const _0x535169 = Object[_0x43aa6f(0x1af)](_0x3f52d6)[_0x43aa6f(0x4a6)](_0x3cf5aa => _0x3f52d6[_0x3cf5aa]);
        _0x1c6c08[_0x43aa6f(0x17f)]['toggle'](_0x43aa6f(0x216), !_0x535169);
    }
    function _0x4491c6(_0x1ace0c) {
        const _0x5e50bb = _0xd1e6d3;
        let _0x3e665b = new Map();
        let _0x43cb4a = [];
        _0x1ace0c['forEach'](_0x329a88 => {
            const _0x3b7743 = _0x3888;
            let _0x37960f = (_0x329a88[_0x3b7743(0x405)] || _0x329a88['key'])[_0x3b7743(0x294)]();
            if (!_0x3e665b['has'](_0x37960f)) {
                _0x3e665b[_0x3b7743(0x2b3)](_0x37960f, {
                    'summary': _0x329a88[_0x3b7743(0x405)],
                    'tag': _0x329a88['tag'],
                    'items': []
                });
                _0x43cb4a[_0x3b7743(0x4ad)](_0x37960f);
            }
            _0x3e665b['get'](_0x37960f)[_0x3b7743(0x357)][_0x3b7743(0x4ad)](_0x329a88);
        });
        let _0x42feec = _0x43cb4a[_0x5e50bb(0x465)](_0x5a7593 => {
            const _0x49ec4f = _0x5e50bb;
            let _0x359168 = _0x3e665b[_0x49ec4f(0x1b9)](_0x5a7593);
            _0x359168['items'][_0x49ec4f(0x2a1)]((_0x2d6b52, _0x14a9f9) => _0x2d6b52[_0x49ec4f(0x11c)] - _0x14a9f9[_0x49ec4f(0x11c)]);
            _0x359168[_0x49ec4f(0x3c9)] = _0x359168['items'][0x0][_0x49ec4f(0x11c)];
            _0x359168[_0x49ec4f(0x242)] = _0x359168['items'][0x0][_0x49ec4f(0x242)];
            return _0x359168;
        });
        _0x42feec[_0x5e50bb(0x2a1)]((_0x5cb18e, _0x4f404e) => _0x5cb18e[_0x5e50bb(0x3c9)] - _0x4f404e['minDiff']);
        return _0x42feec;
    }
    function _0x1a9e35(_0x1f4bb1) {
        const _0x313dda = _0xd1e6d3;
        if (!_0x5f234e)
            return;
        const _0x58d440 = _0x5f234e[_0x313dda(0x1d2)](_0x313dda(0x1b0));
        if (!_0x58d440)
            return;
        let _0x5b509b = '';
        if (_0x3d69aa[_0x313dda(0x37c)] === 0x0) {
            _0x5b509b += _0x313dda(0x45f);
        } else {
            const _0x169c29 = _0x4491c6(_0x3d69aa);
            const _0x3ef215 = _0x169c29['filter'](_0x5120af => _0x3f52d6[_0x106c15(_0x5120af['minDiff'])]);
            if (_0x3ef215['length'] === 0x0) {
                _0x5b509b += _0x313dda(0x146);
            } else {
                _0x3ef215[_0x313dda(0x356)](_0x3fa895 => {
                    const _0x9e61d1 = _0x313dda;
                    const _0x401eb5 = _0x3fa895['items']['length'] > 0x1;
                    const _0xa82032 = _0x1cceb4(_0x3fa895['minDiff'])[_0x9e61d1(0x3d5)];
                    _0x5b509b += _0x9e61d1(0x176)['concat'](_0x401eb5 ? _0x9e61d1(0x28e) : '', '\x22\x20style=\x22--box-accent:\x20')[_0x9e61d1(0x256)](_0xa82032, _0x9e61d1(0x421));
                    _0x3fa895['items']['forEach'](_0x7233ab => {
                        const _0x6c56f = _0x9e61d1;
                        const _0x5285fc = _0x1cceb4(_0x7233ab[_0x6c56f(0x11c)]);
                        const _0xe74055 = _0x4ee990(_0x7233ab[_0x6c56f(0x11c)]);
                        const _0x4fa48e = _0x7233ab['operator'] ? _0x2a7987(_0x7233ab[_0x6c56f(0x242)]) : '';
                        _0x5b509b += '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-card-main\x22\x20style=\x22--box-bg:\x20'[_0x6c56f(0x256)](_0x5285fc['bg'], _0x6c56f(0x1aa))['concat'](_0x5285fc[_0x6c56f(0x23d)], ';\x20--box-accent:\x20')[_0x6c56f(0x256)](_0x5285fc[_0x6c56f(0x3d5)], ';\x22\x20onclick=\x22window.open(\x27/browse/')[_0x6c56f(0x256)](_0x7233ab[_0x6c56f(0x2ad)], _0x6c56f(0x307))[_0x6c56f(0x256)](_0x5285fc['icon'], _0x6c56f(0x471))[_0x6c56f(0x256)](_0xe74055, '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-info\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-key\x22>')[_0x6c56f(0x256)](_0x7233ab[_0x6c56f(0x2ad)], _0x6c56f(0x329))[_0x6c56f(0x256)](_0x7233ab[_0x6c56f(0x2ac)] || _0x6c56f(0x2ab), _0x6c56f(0x49d))[_0x6c56f(0x256)](_0x7233ab[_0x6c56f(0x405)], _0x6c56f(0x370))[_0x6c56f(0x256)](_0x4fa48e ? '<div\x20class=\x22db-operator\x22>👤\x20'[_0x6c56f(0x256)](_0x4fa48e, '</div>') : '', '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>');
                    });
                    _0x5b509b += _0x9e61d1(0x457);
                });
            }
        }
        _0x58d440[_0x313dda(0x2d7)] = _0x5b509b;
        _0x1073a6 = !![];
    }
    const _0x1ffd87 = {
        'sunflower': _0xd1e6d3(0x2e6),
        'rice': '🌾\x20Lúa',
        'tomato': _0xd1e6d3(0x247),
        'apple': _0xd1e6d3(0x124),
        'corn': _0xd1e6d3(0x3f3),
        'strawberry': _0xd1e6d3(0x3dc),
        'banana': _0xd1e6d3(0x197),
        'coffee': _0xd1e6d3(0x398),
        'sakura': '🌸\x20Hoa\x20anh\x20đào'
    };
    let _0x1fd8e2 = null;
    let _0x26f58b = null;
    let _0x3f256f = '';
    function _0x23ca35(_0x398f91, _0x4ff5d9, _0x15188b, _0xa2dc1c, _0x112a92, _0x2ea9af) {
        const _0x5d8989 = _0xd1e6d3;
        if (_0x112a92)
            return 'harvest';
        if (_0x398f91 > _0xa2dc1c)
            return _0x398f91 - _0xa2dc1c > 0x18 * 0x36ee80 ? _0x5d8989(0x2e9) : _0x5d8989(0x438);
        if (_0x398f91 > _0x15188b)
            return (_0x398f91 - _0x15188b) / Math[_0x5d8989(0x24a)](_0xa2dc1c - _0x15188b, 0x1) < 0.5 ? _0x5d8989(0x432) : _0x5d8989(0x3c4);
        if ((_0x45abbb || '')[_0x5d8989(0x141)]('quality\x20control'))
            return _0x5d8989(0x409);
        const _0x3c33f4 = _0x4ff5d9 && _0x4ff5d9 < _0x15188b ? _0x4ff5d9 : _0x15188b - 0xc * 0x36ee80;
        const _0x5c2791 = (_0x398f91 - _0x3c33f4) / (_0x15188b - _0x3c33f4);
        return _0x66af94(_0x5c2791);
    }
    const _0x478832 = [
        _0xd1e6d3(0x1ae),
        _0xd1e6d3(0x43d),
        _0xd1e6d3(0x338),
        _0xd1e6d3(0x271),
        _0xd1e6d3(0x423),
        _0xd1e6d3(0x473),
        _0xd1e6d3(0x135),
        _0xd1e6d3(0x2c8),
        _0xd1e6d3(0x2d1),
        'bloom',
        _0xd1e6d3(0x409)
    ];
    function _0x66af94(_0x5ac408) {
        const _0xcc65c8 = _0xd1e6d3;
        return _0x478832[Math['max'](0x0, Math['min'](0xa, Math[_0xcc65c8(0x297)](_0x5ac408 * 0xb)))];
    }
    const _0xec5ba4 = (_0x5d5255, _0x5477e3, _0x5e7ee2, _0x126e59, _0x37d358, _0x31b557 = 0x0) => '<ellipse\x20cx=\x22'[_0xd1e6d3(0x256)](_0x5d5255, '\x22\x20cy=\x22')['concat'](_0x5477e3, _0xd1e6d3(0x2ee))[_0xd1e6d3(0x256)](_0x5e7ee2, _0xd1e6d3(0x413))[_0xd1e6d3(0x256)](_0x126e59, _0xd1e6d3(0x420))[_0xd1e6d3(0x256)](_0x37d358, _0xd1e6d3(0x443))[_0xd1e6d3(0x256)](_0x31b557, '\x20')[_0xd1e6d3(0x256)](_0x5d5255, '\x20')[_0xd1e6d3(0x256)](_0x5477e3, ')\x22/>');
    const _0x19381b = (_0xb326c6, _0x99addf, _0x26cd48) => '<path\x20d=\x22'['concat'](_0xb326c6, _0xd1e6d3(0x49e))['concat'](_0x99addf, '\x22\x20stroke-width=\x22')[_0xd1e6d3(0x256)](_0x26cd48, _0xd1e6d3(0x1c7));
    function _0x22332b() {
        const _0x4630c8 = _0xd1e6d3;
        const _0xd71a61 = (_0x56c49b, _0x143d5e, _0x53beb3, _0x5cba88, _0x13a61c) => '<'['concat'](_0x13a61c ? _0x4630c8(0x328) : 'linearGradient\x20x1=\x220\x22\x20y1=\x220\x22\x20x2=\x221\x22\x20y2=\x221\x22', _0x4630c8(0x391))[_0x4630c8(0x256)](_0x56c49b, _0x4630c8(0x341))[_0x4630c8(0x256)](_0x143d5e, _0x4630c8(0x180))[_0x4630c8(0x256)](_0x53beb3, _0x4630c8(0x365))[_0x4630c8(0x256)](_0x5cba88, '\x22/></')[_0x4630c8(0x256)](_0x13a61c ? _0x4630c8(0x259) : _0x4630c8(0x1b6), '>');
        return _0x4630c8(0x266) + _0xd71a61('fl', '#9bd35a', _0x4630c8(0x1c5), '#24561a') + _0xd71a61('fw', _0x4630c8(0x1d5), _0x4630c8(0x1cc), _0x4630c8(0x3a1)) + _0xd71a61('fd', _0x4630c8(0x34d), _0x4630c8(0x1ee), _0x4630c8(0x475)) + _0xd71a61(_0x4630c8(0x19a), '#ff9a7a', _0x4630c8(0x1c0), _0x4630c8(0x4be), 0x1) + _0xd71a61('for', _0x4630c8(0x295), '#ef7a1a', _0x4630c8(0x19e), 0x1) + _0xd71a61(_0x4630c8(0x122), '#dcf29a', _0x4630c8(0x20e), _0x4630c8(0x21c), 0x1) + _0xd71a61(_0x4630c8(0x485), _0x4630c8(0x44a), '#ffbe14', '#d97c00', 0x1) + _0xd71a61(_0x4630c8(0x126), '#9c6a40', '#6e4426', _0x4630c8(0x261), 0x1) + _0xd71a61(_0x4630c8(0x456), _0x4630c8(0x38c), _0x4630c8(0x389), '#44281a') + _0x4630c8(0x201);
    }
    const _0x30f134 = () => _0xec5ba4(0x36, 0x6c, 0x1e, 0x9, _0xd1e6d3(0x334)) + [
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
    ][_0xd1e6d3(0x465)]((_0x3543f0, _0x50f664) => _0xec5ba4(0x36 + _0x3543f0[0x0], 0x6b + _0x3543f0[0x1], 1.8 + _0x50f664 % 0x3 * 0.5, 1.2, _0x50f664 % 0x2 ? _0xd1e6d3(0x261) : _0xd1e6d3(0x27a)))[_0xd1e6d3(0x427)]('');
    function _0x4fbc18(_0x172ebd, _0x4bcab5, _0x42b44c, _0x2a07b7, _0xc9d9d5) {
        const _0x446382 = _0xd1e6d3;
        const _0x4e250d = {
            '#5aad3a': 'url(#fl)',
            '#6cc04a': _0x446382(0x1a0),
            '#a58b3a': _0x446382(0x441),
            '#b39b45': _0x446382(0x441),
            '#b0ad45': _0x446382(0x441)
        }[_0x2a07b7] || _0x446382(0x482);
        const _0x483fac = [
            0x7,
            0xd,
            0x13
        ][_0x446382(0x465)](_0x5b5e61 => 'M'['concat'](_0x5b5e61, _0x446382(0x1a1))['concat'](_0x5b5e61, _0x446382(0x10f)))[_0x446382(0x427)]('');
        return '<g\x20transform=\x22translate('[_0x446382(0x256)](_0x172ebd, '\x20')[_0x446382(0x256)](_0x4bcab5, _0x446382(0x470))[_0x446382(0x256)](_0x42b44c, '\x20')[_0x446382(0x256)](Math[_0x446382(0x10a)](_0x42b44c), _0x446382(0x1f7))['concat'](_0xc9d9d5 || 0x0, ')\x22><path\x20d=\x22M0\x200C2-7\x207-13\x2013-11L15-14C21-13\x2026-9\x2032-3C26\x201\x2023\x209\x2014\x209L12\x207C6\x209\x202\x205\x200\x200Z\x22\x20fill=\x22')[_0x446382(0x256)](_0x4e250d, _0x446382(0x1f2))['concat'](_0x483fac, _0x446382(0x299));
    }
    function _0x53b7c1(_0x86264e, _0x3ed9a2, _0x1c40cd, _0x26267d = _0xd1e6d3(0x3dd), _0x5a8168 = _0xd1e6d3(0x22a), _0x23f60b = '#2e1707') {
        const _0x1a892f = _0xd1e6d3;
        const _0x5058e9 = (_0x8ce40, _0x2b45ad, _0x57e9c9, _0x266c6b, _0xececcd) => Array[_0x1a892f(0x499)]({ 'length': _0x8ce40 }, (_0x4670f1, _0x121d2b) => _0x1a892f(0x38a)[_0x1a892f(0x256)](_0x2b45ad + _0x121d2b * 0x168 / _0x8ce40, _0x1a892f(0x470))[_0x1a892f(0x256)](0x1 - _0x121d2b % 0x3 * 0.05, ')\x22\x20d=\x22M-3-10C')[_0x1a892f(0x256)](-_0x266c6b, _0x1a892f(0x282))[_0x1a892f(0x256)](-_0x266c6b * 0.8, '\x20')[_0x1a892f(0x256)](-_0x57e9c9 * 0.82, _0x1a892f(0x2b8))[_0x1a892f(0x256)](-_0x57e9c9, 'C')[_0x1a892f(0x256)](_0x266c6b * 0.9, '\x20')[_0x1a892f(0x256)](-_0x57e9c9 * 0.8, '\x20')[_0x1a892f(0x256)](_0x266c6b, '-15\x203-10Z\x22\x20fill=\x22')[_0x1a892f(0x256)](_0xececcd, _0x1a892f(0x31a)))[_0x1a892f(0x427)]('');
        let _0x55049e = '';
        for (let _0x2c7ee1 = 0x1; _0x2c7ee1 < 0x37; _0x2c7ee1++) {
            const _0x11eda8 = 1.75 * Math[_0x1a892f(0x20b)](_0x2c7ee1), _0x36399d = _0x2c7ee1 * 2.39996;
            _0x55049e += _0x1a892f(0x3f9)['concat']((_0x11eda8 * Math[_0x1a892f(0x484)](_0x36399d))[_0x1a892f(0x4aa)](0x1), _0x1a892f(0x323))[_0x1a892f(0x256)]((_0x11eda8 * Math[_0x1a892f(0x3b1)](_0x36399d))[_0x1a892f(0x4aa)](0x1), _0x1a892f(0x335))[_0x1a892f(0x256)](_0x2c7ee1 > 0x1e && _0x2c7ee1 % 0x3 === 0x0 ? _0x1a892f(0x2c4) : '#160a02', _0x1a892f(0x231));
        }
        return _0x1a892f(0x3ad)[_0x1a892f(0x256)](_0x86264e, '\x20')['concat'](_0x3ed9a2, ')\x20scale(')[_0x1a892f(0x256)](_0x1c40cd, ')\x22>')[_0x1a892f(0x256)](_0x5058e9(0xf, 0xc, 0x1d, 0x8, _0x26267d))[_0x1a892f(0x256)](_0x5058e9(0xf, 0x0, 0x19, 0x7, _0x26267d), _0x1a892f(0x442))[_0x1a892f(0x256)](_0x5a8168, _0x1a892f(0x115))[_0x1a892f(0x256)](_0x23f60b, '\x22/>')[_0x1a892f(0x256)](_0x55049e, _0x1a892f(0x4d2));
    }
    const _0x32b9d7 = (_0x18295f, _0x365a8d, _0x228d3d) => _0xd1e6d3(0x3ad)['concat'](_0x18295f, '\x20')[_0xd1e6d3(0x256)](_0x365a8d, _0xd1e6d3(0x470))[_0xd1e6d3(0x256)](_0x228d3d / 0xa, _0xd1e6d3(0x401));
    const _0x12662c = (_0x1eefef, _0x49538b, _0x96f6d5, _0x3039b0 = _0xd1e6d3(0x2be)) => _0xd1e6d3(0x3ad)[_0xd1e6d3(0x256)](_0x1eefef, '\x20')['concat'](_0x49538b, _0xd1e6d3(0x470))[_0xd1e6d3(0x256)](_0x96f6d5 / 0xa, _0xd1e6d3(0x33b))['concat'](_0x3039b0, _0xd1e6d3(0x346));
    const _0x5aaac0 = (_0x1bedee, _0x301acc, _0x4f46da, _0x54d7e6, _0x1c79d5 = 3.5) => [
        0x0,
        0x48,
        0x90,
        0xd8,
        0x120
    ][_0xd1e6d3(0x465)](_0x4f0629 => _0xd1e6d3(0x3f9)[_0xd1e6d3(0x256)](_0x1bedee, '\x22\x20cy=\x22')[_0xd1e6d3(0x256)](_0x301acc - _0x1c79d5, _0xd1e6d3(0x194))[_0xd1e6d3(0x256)](_0x1c79d5, _0xd1e6d3(0x420))[_0xd1e6d3(0x256)](_0x4f46da, _0xd1e6d3(0x443))[_0xd1e6d3(0x256)](_0x4f0629, '\x20')[_0xd1e6d3(0x256)](_0x1bedee, '\x20')[_0xd1e6d3(0x256)](_0x301acc, ')\x22/>'))[_0xd1e6d3(0x427)]('') + _0xd1e6d3(0x3f9)[_0xd1e6d3(0x256)](_0x1bedee, _0xd1e6d3(0x323))[_0xd1e6d3(0x256)](_0x301acc, _0xd1e6d3(0x194))[_0xd1e6d3(0x256)](_0x1c79d5 * 0.7, _0xd1e6d3(0x420))[_0xd1e6d3(0x256)](_0x54d7e6, '\x22/>');
    function _0x33fa78(_0x2eb079) {
        const _0x59c1ef = _0xd1e6d3;
        if (_0x2eb079 === _0x59c1ef(0x432))
            return _0x19381b(_0x59c1ef(0x44f), _0x59c1ef(0x1cb), 0x5) + _0x4fbc18(0x34, 0x5a, -0x1, _0x59c1ef(0x498), 0x14) + _0x4fbc18(0x35, 0x5e, 0x1, _0x59c1ef(0x2df), 0x19) + _0x53b7c1(0x50, 0x48, 0.75, _0x59c1ef(0x2c1), '#86684f', _0x59c1ef(0x278));
        if (_0x2eb079 === _0x59c1ef(0x3c4))
            return _0x19381b('M54\x20108Q46\x2068\x2062\x2062Q78\x2056\x2080\x2080', '#8f7636', 0x5) + _0x4fbc18(0x34, 0x5a, -0.9, _0x59c1ef(0x22f), -0xa) + _0x4fbc18(0x35, 0x60, 0.9, _0x59c1ef(0x184), 0x2d) + _0x53b7c1(0x51, 0x56, 0.6, _0x59c1ef(0x18b), _0x59c1ef(0x3bf), _0x59c1ef(0x248));
        if (_0x2eb079 === _0x59c1ef(0x438))
            return _0x19381b(_0x59c1ef(0x301), _0x59c1ef(0x37f), 4.5) + _0x4fbc18(0x34, 0x5a, -0.7, _0x59c1ef(0x13f), -0x1e) + _0x4fbc18(0x34, 0x50, 0.6, _0x59c1ef(0x433), 0x4b) + '<circle\x20cx=\x2277\x22\x20cy=\x2288\x22\x20r=\x229\x22\x20fill=\x22#5c4326\x22/>';
        const _0x57b366 = {
            'seedling': 0x50,
            'young': 0x44,
            'grow': 0x38,
            'tall': 0x2a
        }[_0x2eb079] || 0x30;
        let _0x4179f1 = _0x19381b('M54\x20108Q49\x20'['concat']((0x6c + _0x57b366) / 0x2, _0x59c1ef(0x363))[_0x59c1ef(0x256)](_0x57b366), _0x59c1ef(0x439), 0x5);
        if (_0x2eb079 === _0x59c1ef(0x271))
            return _0x4179f1 + _0x4fbc18(0x34, 0x5c, -0.7, _0x59c1ef(0x47c), 0xf) + _0x4fbc18(0x35, 0x5a, 0.7, _0x59c1ef(0x1df), -0x14) + _0x4fbc18(0x36, 0x50, 0.45, _0x59c1ef(0x1df), -0x23);
        _0x4179f1 += _0x4fbc18(0x34, 0x56, -1.1, _0x59c1ef(0x1df), 0xf) + _0x4fbc18(0x35, 0x5e, 1.1, _0x59c1ef(0x47c), -0x14);
        if (_0x2eb079 === _0x59c1ef(0x423))
            return _0x4179f1 + _0x4fbc18(0x36, 0x44, 0.6, '#6cc04a', -0x1e);
        if (_0x2eb079 === _0x59c1ef(0x473) || _0x2eb079 === _0x59c1ef(0x135))
            _0x4179f1 += _0x4fbc18(0x34, 0x46, -0.9, '#5aad3a', 0x14) + _0x4fbc18(0x36, 0x42, 0.9, _0x59c1ef(0x1df), -0x1e);
        if (_0x2eb079 === _0x59c1ef(0x473))
            return _0x4179f1 + _0x4fbc18(0x36, 0x38, 0.6, '#6cc04a', -0x28);
        if (_0x2eb079 === _0x59c1ef(0x135))
            return _0x4179f1 + _0x4fbc18(0x34, 0x34, -0.7, '#6cc04a', 0x1e) + _0x4fbc18(0x36, 0x2a, 0.6, _0x59c1ef(0x1df), -0x28);
        if (_0x2eb079 === 'bud')
            return _0x4179f1 + _0xec5ba4(0x36, 0x2c, 0x8, 0xa, _0x59c1ef(0x41d));
        if (_0x2eb079 === _0x59c1ef(0x2d1))
            return _0x4179f1 + _0xec5ba4(0x36, 0x28, 0xd, 0x10, _0x59c1ef(0x41d)) + _0x59c1ef(0x212);
        if (_0x2eb079 === _0x59c1ef(0x170))
            return _0x4179f1 + [
                -0x3c,
                -0x1e,
                0x0,
                0x1e,
                0x3c
            ][_0x59c1ef(0x465)](_0x3e2e05 => _0xec5ba4(0x36, 0x1e, 0x6, 0xe, _0x59c1ef(0x45b), 0x0)[_0x59c1ef(0x336)](_0x59c1ef(0x240), _0x59c1ef(0x312)['concat'](_0x3e2e05, _0x59c1ef(0x31f))))[_0x59c1ef(0x427)]('') + _0xec5ba4(0x36, 0x30, 0xd, 0xa, _0x59c1ef(0x41d));
        return _0x4179f1 + _0x53b7c1(0x36, 0x2a, 1.15);
    }
    function _0x35dd57(_0x3f541f) {
        const _0x31ea67 = _0xd1e6d3;
        const [_0x6954e7, _0x16f9de, _0x3cd9d3, _0x2b3f73, _0x5a4e06] = {
            'seedling': [
                0x20,
                0x10,
                _0x31ea67(0x1df),
                0x4,
                0x6
            ],
            'young': [
                0x2e,
                0x1a,
                '#5aad3a',
                0x8,
                0x9
            ],
            'grow': [
                0x38,
                0x24,
                _0x31ea67(0x439),
                0x10,
                0xd
            ],
            'tall': [
                0x4a,
                0x1c,
                _0x31ea67(0x47c),
                0xa,
                0xd
            ],
            'bud': [
                0x46,
                0x18,
                _0x31ea67(0x439),
                0x8,
                0xb
            ],
            'budbig': [
                0x44,
                0x1e,
                _0x31ea67(0x47c),
                0xc,
                0x9
            ],
            'bloom': [
                0x46,
                0x20,
                _0x31ea67(0x2fb),
                0xe,
                0x9
            ],
            'ripe': [
                0x42,
                0x24,
                _0x31ea67(0x1b7),
                0x14,
                0x8
            ],
            'wilt': [
                0x32,
                0x28,
                _0x31ea67(0x140),
                0x1e,
                0x9
            ],
            'wither': [
                0x2a,
                0x2a,
                _0x31ea67(0x2e2),
                0x20,
                0x8
            ],
            'dead': [
                0x22,
                0x2c,
                '#8d7b4a',
                0x1c,
                0x7
            ]
        }[_0x3f541f] || [
            0x20,
            0x10,
            _0x31ea67(0x1df),
            0x4,
            0x6
        ];
        let _0x174cf2 = '';
        for (let _0x462ac9 = 0x0; _0x462ac9 < _0x5a4e06; _0x462ac9++) {
            const _0x35ae0b = _0x462ac9 / (_0x5a4e06 - 0x1) * 0x2 - 0x1, _0x116eb5 = _0x6954e7 - _0x462ac9 % 0x3 * 0x7;
            const _0x1b750d = 0x36 + _0x35ae0b * _0x16f9de, _0x2bae5c = 0x6c - _0x116eb5 + Math['abs'](_0x35ae0b) * _0x2b3f73 + _0x462ac9 % 0x2 * 0x3;
            const _0x567565 = 0x36 + _0x35ae0b * _0x16f9de * 0.4, _0x33f27d = 0x6c - _0x116eb5 - 0xa;
            _0x174cf2 += _0x31ea67(0x2a9)['concat'](0x34 + _0x35ae0b * 0x5, _0x31ea67(0x496))['concat'](_0x567565 - 1.6, '\x20')[_0x31ea67(0x256)](_0x33f27d, '\x20')[_0x31ea67(0x256)](_0x1b750d, '\x20')[_0x31ea67(0x256)](_0x2bae5c, 'Q')[_0x31ea67(0x256)](_0x567565 + 1.6, '\x20')[_0x31ea67(0x256)](_0x33f27d + 0x3, '\x20')[_0x31ea67(0x256)](0x38 + _0x35ae0b * 0x5, _0x31ea67(0x25b))['concat'](_0x3cd9d3, _0x31ea67(0x231));
        }
        if (_0x3f541f === _0x31ea67(0x2c8))
            return _0x174cf2 + [
                0x2c,
                0x36,
                0x40
            ][_0x31ea67(0x465)]((_0x485e4b, _0x2a577a) => _0x19381b(_0x31ea67(0x3af)[_0x31ea67(0x256)](_0x485e4b, _0x31ea67(0x48c))[_0x31ea67(0x256)](_0x485e4b, _0x31ea67(0x384)), _0x31ea67(0x439), 2.5) + _0xec5ba4(_0x485e4b, 0x28 + _0x2a577a % 0x2 * -0x6, 3.5, 0xd, '#a9d65a', (_0x485e4b - 0x36) * 0.8))[_0x31ea67(0x427)]('');
        const _0x10dc5e = {
            'budbig': _0x31ea67(0x315),
            'bloom': '#dbe77a',
            'ripe': _0x31ea67(0x319),
            'wilt': _0x31ea67(0x1e9),
            'wither': _0x31ea67(0x1c4),
            'dead': _0x31ea67(0x3a3)
        }[_0x3f541f];
        if (!_0x10dc5e)
            return _0x174cf2;
        const _0x11a43a = _0x3f541f === 'ripe' ? _0x31ea67(0x380) : _0x31ea67(0x24e);
        const _0x532039 = {
            'budbig': 0x6,
            'bloom': 0x10,
            'ripe': 0x22,
            'wilt': 0x28,
            'wither': 0x2e,
            'dead': 0x2e
        }[_0x3f541f];
        const _0x4cbbe0 = {
            'budbig': 0x14,
            'bloom': 0x12,
            'ripe': 0x16,
            'wilt': 0x2e,
            'wither': 0x36,
            'dead': 0x3e
        }[_0x3f541f];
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
        ][_0x31ea67(0x356)](([_0x271fee, _0x5787c9]) => {
            const _0x3ee39e = _0x31ea67;
            const _0x367d0d = _0x271fee < 0x0 ? -0x1 : 0x1;
            const _0x42cc9d = [
                    0x36 + _0x271fee * 0.15,
                    0x68
                ], _0x2f022b = [
                    0x36 + _0x271fee * 0.7,
                    _0x4cbbe0 + _0x5787c9 - 0x10
                ], _0xe1a0c4 = [
                    0x36 + _0x271fee + _0x367d0d * _0x532039 * 0.45,
                    _0x4cbbe0 + _0x5787c9 + _0x532039
                ];
            _0x174cf2 += _0x19381b('M'[_0x3ee39e(0x256)](_0x42cc9d, 'Q')[_0x3ee39e(0x256)](_0x2f022b, '\x20')[_0x3ee39e(0x256)](_0xe1a0c4), _0x3cd9d3, 1.6);
            for (let _0x544390 = 0x0; _0x544390 < 0x6; _0x544390++) {
                const _0x3e3a1d = 0.5 + _0x544390 * 0.1, _0x111727 = 0x1 - _0x3e3a1d;
                const _0x5b1725 = _0x111727 * _0x111727 * _0x42cc9d[0x0] + 0x2 * _0x111727 * _0x3e3a1d * _0x2f022b[0x0] + _0x3e3a1d * _0x3e3a1d * _0xe1a0c4[0x0], _0x391c27 = _0x111727 * _0x111727 * _0x42cc9d[0x1] + 0x2 * _0x111727 * _0x3e3a1d * _0x2f022b[0x1] + _0x3e3a1d * _0x3e3a1d * _0xe1a0c4[0x1];
                const _0x257026 = _0x544390 % 0x2 ? 0x1 : -0x1, _0x3161c6 = _0x3f541f === _0x3ee39e(0x2d1) ? 0x7 : 0xd - _0x544390;
                const _0x295544 = _0x5b1725 + _0x257026 * 0x4 + _0x367d0d * 0x2, _0x385a41 = _0x391c27 + (_0x3f541f === _0x3ee39e(0x2d1) ? -_0x3161c6 : _0x3161c6);
                _0x174cf2 += _0x19381b('M'['concat'](_0x5b1725, '\x20')[_0x3ee39e(0x256)](_0x391c27, 'Q')['concat'](_0x295544, '\x20')[_0x3ee39e(0x256)](_0x391c27, '\x20')[_0x3ee39e(0x256)](_0x295544, '\x20')['concat'](_0x385a41), _0x3cd9d3, 0.8);
                [
                    0.35,
                    0.65,
                    0x1
                ][_0x3ee39e(0x356)]((_0x108c51, _0x343cc8) => {
                    const _0x38de66 = _0x3ee39e;
                    const _0xd01ef1 = _0x5b1725 + (_0x295544 - _0x5b1725) * Math[_0x38de66(0x20b)](_0x108c51) + (_0x343cc8 % 0x2 ? 1.6 : -0x1), _0x3c761c = _0x391c27 + (_0x385a41 - _0x391c27) * _0x108c51;
                    _0x174cf2 += _0x38de66(0x429)[_0x38de66(0x256)](_0xd01ef1[_0x38de66(0x4aa)](0x1), _0x38de66(0x323))[_0x38de66(0x256)](_0x3c761c[_0x38de66(0x4aa)](0x1), _0x38de66(0x27b))[_0x38de66(0x256)](_0x10dc5e, _0x38de66(0x49e))[_0x38de66(0x256)](_0x11a43a, _0x38de66(0x4b4))[_0x38de66(0x256)](_0x257026 * -0x12, '\x20')['concat'](_0xd01ef1[_0x38de66(0x4aa)](0x1), '\x20')[_0x38de66(0x256)](_0x3c761c['toFixed'](0x1), ')\x22/>');
                    if (_0x3f541f === _0x38de66(0x170) && _0x343cc8 === 0x1 && _0x544390 % 0x2)
                        _0x174cf2 += _0x38de66(0x3f9)[_0x38de66(0x256)](_0xd01ef1 + 0x3, _0x38de66(0x323))[_0x38de66(0x256)](_0x3c761c, _0x38de66(0x40f));
                });
            }
        });
        return _0x174cf2;
    }
    function _0x26db45(_0x4fc1d6, _0x4c91bc, _0x51d237, _0x21cee7, _0x146be1) {
        const _0x2ca076 = _0xd1e6d3;
        return _0x19381b('M'['concat'](_0x4fc1d6, '\x20')[_0x2ca076(0x256)](_0x4c91bc, 'q')['concat'](_0x51d237 * 0xe * _0x21cee7, '\x20')[_0x2ca076(0x256)](-0x7 * _0x21cee7, '\x20')[_0x2ca076(0x256)](_0x51d237 * 0x1c * _0x21cee7, '\x20')[_0x2ca076(0x256)](-0x1 * _0x21cee7), _0x2ca076(0x4a8), 1.4) + _0x4fbc18(_0x4fc1d6 + _0x51d237 * 0x9 * _0x21cee7, _0x4c91bc - 0x4 * _0x21cee7, _0x51d237 * _0x21cee7 * 0.5, _0x146be1, -0x37) + _0x4fbc18(_0x4fc1d6 + _0x51d237 * 0xe * _0x21cee7, _0x4c91bc - 0x4 * _0x21cee7, _0x51d237 * _0x21cee7 * 0.5, _0x146be1, 0x2d) + _0x4fbc18(_0x4fc1d6 + _0x51d237 * 0x15 * _0x21cee7, _0x4c91bc - 0x4 * _0x21cee7, _0x51d237 * _0x21cee7 * 0.45, _0x146be1, -0x32) + _0x4fbc18(_0x4fc1d6 + _0x51d237 * 0x1b * _0x21cee7, _0x4c91bc - 0x1 * _0x21cee7, _0x51d237 * _0x21cee7 * 0.55, _0x146be1, 0x5);
    }
    function _0x52e120(_0x4b692d) {
        const _0x4ac11d = _0xd1e6d3;
        const _0x3055bf = {
            'wilt': [
                _0x4ac11d(0x396),
                '#b0ad45',
                0x1c
            ],
            'wither': [
                _0x4ac11d(0x408),
                _0x4ac11d(0x22f),
                0xe
            ],
            'dead': [
                _0x4ac11d(0x1d7),
                _0x4ac11d(0x13f),
                0x0
            ]
        }[_0x4b692d];
        const _0x445235 = _0x3055bf ? _0x3055bf[0x0] : '#4f8a2c', _0x3b382f = _0x3055bf ? _0x3055bf[0x1] : _0x4ac11d(0x47c);
        const _0x19a881 = {
            'seedling': 0x52,
            'young': 0x44,
            'grow': 0x34
        }[_0x4b692d] || 0x1e;
        const _0x25223 = _0x4b692d === _0x4ac11d(0x271) || _0x4b692d === _0x4ac11d(0x423);
        let _0x48d36a = _0x25223 ? '' : _0x19381b('M63\x20109L64\x2020', _0x4ac11d(0x35a), 3.5) + _0x19381b(_0x4ac11d(0x3e5), '#d9ab74', 0.8);
        const _0xd04443 = _0x3055bf ? _0x4ac11d(0x425)[_0x4ac11d(0x256)](_0x19a881 + 0x16) : _0x4ac11d(0x193)[_0x4ac11d(0x256)](_0x19a881 + 0x14, _0x4ac11d(0x2aa))[_0x4ac11d(0x256)](_0x19a881);
        _0x48d36a += _0x19381b(_0x4ac11d(0x4c4)[_0x4ac11d(0x256)]((0x6c + _0x19a881) / 0x2 + 0xc, _0x4ac11d(0x352))[_0x4ac11d(0x256)]((0x6c + _0x19a881) / 0x2, _0x4ac11d(0x363))[_0x4ac11d(0x256)]((0x6c + _0x19a881) / 0x2 - 0x8)[_0x4ac11d(0x256)](_0xd04443), _0x445235, _0x25223 ? 0x3 : 4.5);
        const _0x404d80 = {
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
        }[_0x4b692d] || (_0x4b692d === _0x4ac11d(0x438) ? [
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
        _0x404d80[_0x4ac11d(0x356)](([_0x46976b, _0x1adf45], _0x25591a) => {
            const _0x1858d6 = _0x25591a % 0x2 ? 0x1 : -0x1, _0xf75476 = _0x3055bf ? 0xa : 0x0;
            _0x48d36a += _0x26db45(0x36, _0x46976b + _0xf75476, _0x1858d6, _0x1adf45, _0x3b382f) + (_0x25591a < 0x3 && !_0x25223 && _0x4b692d !== 'dead' ? _0x26db45(0x36, _0x46976b - 0x7 + _0xf75476, -_0x1858d6, _0x1adf45 * 0.6, _0x3b382f) : '');
        });
        if (!_0x25223)
            _0x48d36a += _0x19381b(_0x4ac11d(0x154), _0x4ac11d(0x321), 1.5);
        const _0x59bc42 = [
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
        const _0x5a9da6 = _0x2b5f95 => _0x59bc42[_0x4ac11d(0x465)](([_0x16d56e, _0xa0d542]) => _0x19381b(_0x4ac11d(0x1bf)[_0x4ac11d(0x256)](_0xa0d542 - 0xe, 'Q')[_0x4ac11d(0x256)](_0x16d56e, '\x20')[_0x4ac11d(0x256)](_0xa0d542 - 0x12, '\x20')[_0x4ac11d(0x256)](_0x16d56e, '\x20')[_0x4ac11d(0x256)](_0xa0d542 - 0x6), _0x445235, 1.8) + _0x2b5f95(_0x16d56e, _0xa0d542))['join']('');
        if (_0x4b692d === _0x4ac11d(0x2c8))
            _0x48d36a += _0x5a9da6((_0x549435, _0x35d04c) => [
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
            ][_0x4ac11d(0x465)](_0x1a8a97 => _0xec5ba4(_0x549435 + _0x1a8a97[0x0], _0x35d04c + _0x1a8a97[0x1], 2.2, 3.2, _0x4ac11d(0x483)))[_0x4ac11d(0x427)](''));
        if (_0x4b692d === _0x4ac11d(0x2d1))
            _0x48d36a += _0x5a9da6((_0x1a4032, _0x1bdad7) => [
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
            ][_0x4ac11d(0x465)](_0x2e138d => _0xec5ba4(_0x1a4032 + _0x2e138d[0x0], _0x1bdad7 + _0x2e138d[0x1], 0x3, 4.5, '#ffd43b') + _0x4ac11d(0x2a9)['concat'](_0x1a4032 + _0x2e138d[0x0] - 0x4, '\x20')[_0x4ac11d(0x256)](_0x1bdad7 + _0x2e138d[0x1] - 0x2, _0x4ac11d(0x450)))[_0x4ac11d(0x427)](''));
        if (_0x4b692d === _0x4ac11d(0x170))
            _0x48d36a += _0x5a9da6((_0x4d64f4, _0x4fb00f) => [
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
            ][_0x4ac11d(0x465)](_0x2dad61 => '<path\x20transform=\x22translate('[_0x4ac11d(0x256)](_0x4d64f4 + _0x2dad61[0x0], '\x20')['concat'](_0x4fb00f + _0x2dad61[0x1], ')\x22\x20d=\x22M0-8L2-2L8-2L3\x201L5\x207L0\x203L-5\x207L-3\x201L-8-2L-2-2Z\x22\x20fill=\x22#ffd61f\x22\x20stroke=\x22#c98f00\x22\x20stroke-width=\x220.5\x22/><circle\x20cx=\x22')['concat'](_0x4d64f4 + _0x2dad61[0x0], _0x4ac11d(0x323))[_0x4ac11d(0x256)](_0x4fb00f + _0x2dad61[0x1], _0x4ac11d(0x3ea)))[_0x4ac11d(0x427)](''));
        if (_0x4b692d === _0x4ac11d(0x409))
            _0x48d36a += _0x5a9da6((_0x5b79af, _0x341d5c) => _0x12662c(_0x5b79af - 0x6, _0x341d5c, 6.5) + _0x12662c(_0x5b79af + 0x6, _0x341d5c + 0x2, 0x6, _0x4ac11d(0x3ef)) + _0x12662c(_0x5b79af, _0x341d5c + 0x9, 0x7) + (_0x5b79af > 0x3c ? _0x12662c(_0x5b79af + 0x3, _0x341d5c - 0x7, 0x5, _0x4ac11d(0x483)) : ''));
        if (_0x4b692d === _0x4ac11d(0x432))
            _0x48d36a += _0x12662c(0x24, 0x54, 0x8, 'url(#for)') + _0x12662c(0x4a, 0x5c, 0x7) + _0x12662c(0x1e, 0x6b, 0x6);
        if (_0x4b692d === _0x4ac11d(0x3c4) || _0x4b692d === _0x4ac11d(0x438))
            _0x48d36a += _0x12662c(0x22, 0x6c, 0x6, _0x4ac11d(0x213)) + _0x12662c(0x4c, 0x6c, 0x5, '#6e3020');
        return _0x48d36a;
    }
    function _0x3f4e9e(_0x14034d, _0x345161, _0x1e4ec5, _0x562d12, _0x3808f3) {
        const _0x5c5ac4 = _0xd1e6d3;
        const _0x4485c2 = _0x5c5ac4(0x3d1)[_0x5c5ac4(0x256)](_0x562d12, ')');
        let _0x44785a = '';
        for (let _0x19cf7e = 0x0; _0x19cf7e < _0x3808f3; _0x19cf7e++) {
            const _0x41b0b7 = _0x1e4ec5 * Math[_0x5c5ac4(0x20b)]((_0x19cf7e + 0.5) / _0x3808f3), _0x444148 = _0x19cf7e * 2.39996;
            _0x44785a += _0x5c5ac4(0x2c6)[_0x5c5ac4(0x256)]((_0x14034d + _0x41b0b7 * Math[_0x5c5ac4(0x484)](_0x444148))['toFixed'](0x1), '\x20')[_0x5c5ac4(0x256)]((_0x345161 + _0x41b0b7 * Math[_0x5c5ac4(0x3b1)](_0x444148) * 0.85)['toFixed'](0x1), _0x5c5ac4(0x1f7))[_0x5c5ac4(0x256)](_0x19cf7e * 0x43 % 0x168, _0x5c5ac4(0x290))[_0x5c5ac4(0x256)](_0x4485c2, '\x22\x20stroke=\x22#1f4416\x22\x20stroke-width=\x220.35\x22/>');
        }
        return _0x44785a;
    }
    function _0x4bed44(_0x5d4705) {
        const _0x1cc1cc = _0xd1e6d3;
        if (_0x5d4705 === _0x1cc1cc(0x271))
            return _0x19381b('M54\x20108Q52\x2096\x2054\x2082', _0x1cc1cc(0x35a), 0x3) + _0x4fbc18(0x36, 0x5c, -0.6, '#5aad3a', 0xf) + _0x4fbc18(0x36, 0x58, 0.65, _0x1cc1cc(0x47c), -0x19) + _0x4fbc18(0x36, 0x52, -0.5, _0x1cc1cc(0x47c), 0x2d) + _0x4fbc18(0x36, 0x52, 0.5, _0x1cc1cc(0x47c), -0x37);
        if (_0x5d4705 === _0x1cc1cc(0x423))
            return _0x19381b(_0x1cc1cc(0x359), _0x1cc1cc(0x35a), 3.5) + [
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
            ][_0x1cc1cc(0x465)](([_0x41e310, _0x3cd129]) => _0x3f4e9e(_0x41e310, _0x3cd129, 0x9, 'fl', 0x9))[_0x1cc1cc(0x427)]('');
        const _0x5c556e = _0x1cc1cc(0x416) + _0x19381b(_0x1cc1cc(0x139), _0x1cc1cc(0x2c7), 0.8);
        const _0x1e5765 = _0x19381b(_0x1cc1cc(0x38b), 'url(#fbark)', 3.5);
        if (_0x5d4705 === 'dead')
            return _0x5c556e + _0x1e5765 + _0x19381b('M30\x2052l-5-12M78\x2048l5-13M54\x2028l7-9M44\x2032l-8-4', _0x1cc1cc(0x1e3), 1.8);
        const _0x3b2c3f = {
            'grow': 0.65,
            'tall': 0.9
        }[_0x5d4705] || 0x1;
        const _0x36dc9c = {
            'wilt': 'fw',
            'wither': 'fd'
        }[_0x5d4705] || 'fl';
        const _0x40c85c = _0x5d4705 === _0x1cc1cc(0x3c4) ? [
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
        const _0x4cc121 = {
            'fw': _0x1cc1cc(0x46a),
            'fd': _0x1cc1cc(0x25a)
        }[_0x36dc9c] || '#2c6320';
        const _0x99f0bf = _0x5d4705 === 'wither' ? '' : _0x40c85c['map'](_0x49b839 => '<circle\x20cx=\x22'[_0x1cc1cc(0x256)](_0x49b839[0x0], _0x1cc1cc(0x323))[_0x1cc1cc(0x256)](_0x49b839[0x1], _0x1cc1cc(0x194))['concat'](_0x49b839[0x2] * 0.85, _0x1cc1cc(0x420))[_0x1cc1cc(0x256)](_0x4cc121, _0x1cc1cc(0x231)))[_0x1cc1cc(0x427)]('');
        let _0x3a6bed = _0x5c556e + '<g\x20transform=\x22translate(54\x2072)\x20scale('['concat'](_0x3b2c3f, _0x1cc1cc(0x28c))['concat'](_0x1e5765)[_0x1cc1cc(0x256)](_0x99f0bf)[_0x1cc1cc(0x256)](_0x40c85c[_0x1cc1cc(0x465)](_0x3d304f => _0x3f4e9e(_0x3d304f[0x0], _0x3d304f[0x1], _0x3d304f[0x2], _0x36dc9c, _0x3d304f[0x3]))[_0x1cc1cc(0x427)](''), _0x1cc1cc(0x4d2));
        const _0x1c5841 = [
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
        if (_0x5d4705 === 'bud')
            _0x3a6bed += _0x1c5841[_0x1cc1cc(0x465)](([_0x4a6455, _0x233bcf]) => [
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
            ][_0x1cc1cc(0x465)](_0x2f931f => _0xec5ba4(_0x4a6455 + _0x2f931f[0x0], _0x233bcf + _0x2f931f[0x1], 2.2, 2.8, '#f2789b'))['join'](''))[_0x1cc1cc(0x427)]('');
        if (_0x5d4705 === _0x1cc1cc(0x2d1))
            _0x3a6bed += _0x1c5841[_0x1cc1cc(0x465)](([_0x5f2502, _0x183bac]) => [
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
            ][_0x1cc1cc(0x465)](_0x42bdd3 => _0xec5ba4(_0x5f2502 + _0x42bdd3[0x0], _0x183bac + _0x42bdd3[0x1], 3.5, 4.2, _0x1cc1cc(0x4b8)) + _0xec5ba4(_0x5f2502 + _0x42bdd3[0x0], _0x183bac + _0x42bdd3[0x1] + 3.5, 2.8, 1.6, _0x1cc1cc(0x1ad)))[_0x1cc1cc(0x427)](''))[_0x1cc1cc(0x427)]('');
        if (_0x5d4705 === _0x1cc1cc(0x170))
            _0x3a6bed += _0x1c5841[_0x1cc1cc(0x465)](([_0x5570bb, _0x1e7bec]) => _0x5aaac0(_0x5570bb - 0x4, _0x1e7bec, '#fff', _0x1cc1cc(0x468), 3.6) + _0x5aaac0(_0x5570bb + 0x4, _0x1e7bec + 0x4, _0x1cc1cc(0x39c), _0x1cc1cc(0x468), 0x3))[_0x1cc1cc(0x427)]('');
        if (_0x5d4705 === _0x1cc1cc(0x409))
            _0x3a6bed += _0x1c5841['map'](_0x207c1e => _0x32b9d7(_0x207c1e[0x0], _0x207c1e[0x1], 7.5))[_0x1cc1cc(0x427)]('') + _0x32b9d7(0x1e, 0x6a, 5.5);
        if (_0x5d4705 === _0x1cc1cc(0x432))
            _0x3a6bed += _0x32b9d7(0x22, 0x40, 0x6) + _0x32b9d7(0x46, 0x44, 0x6) + _0x32b9d7(0x1c, 0x6b, 5.5) + _0x32b9d7(0x50, 0x6c, 0x5);
        if (_0x5d4705 === 'wither')
            _0x3a6bed += _0xec5ba4(0x20, 0x6c, 0x6, 0x4, _0x1cc1cc(0x42c)) + _0xec5ba4(0x4c, 0x6d, 0x6, 0x4, '#6a3420') + _0xec5ba4(0x42, 0x6b, 0x4, 0x3, _0x1cc1cc(0x42c));
        return _0x3a6bed;
    }
    function _0x4c070d(_0x113004) {
        const _0x78ce87 = _0xd1e6d3;
        const _0x476205 = {
            'wilt': [
                _0x78ce87(0x228),
                _0x78ce87(0x4d0),
                0x16
            ],
            'wither': [
                _0x78ce87(0x460),
                _0x78ce87(0x217),
                0x22
            ],
            'dead': [
                '#7a6544',
                _0x78ce87(0x1ea),
                0x2a
            ]
        }[_0x113004];
        const _0x38e6e4 = _0x476205 ? _0x476205[0x0] : _0x78ce87(0x4c6), _0x5030d9 = _0x476205 ? _0x476205[0x1] : _0x78ce87(0x308), _0xa77e42 = _0x476205 ? _0x476205[0x2] : 0x0;
        const _0x359a7a = {
            'seedling': 0x54,
            'young': 0x46,
            'grow': 0x36,
            'tall': 0x1e,
            'wilt': 0x22,
            'wither': 0x2c,
            'dead': 0x34
        }[_0x113004] || 0x1c;
        let _0x545fd7 = _0x19381b(_0x78ce87(0x327)[_0x78ce87(0x256)]((0x6c + _0x359a7a) / 0x2, '\x20')['concat'](_0x476205 ? 0x3c : 0x36, '\x20')[_0x78ce87(0x256)](_0x359a7a), _0x38e6e4, _0x113004 === _0x78ce87(0x271) ? 3.5 : 0x6);
        const _0x575931 = {
            'seedling': 0x3,
            'young': 0x4,
            'grow': 0x5,
            'dead': 0x4
        }[_0x113004] || 0x6;
        for (let _0x3911a1 = 0x0; _0x3911a1 < _0x575931; _0x3911a1++) {
            const _0xd49a3a = _0x3911a1 % 0x2 ? 0x1 : -0x1, _0x550cc9 = 0x66 - _0x3911a1 * (0x66 - _0x359a7a) / _0x575931;
            const _0x52b314 = _0x113004 === _0x78ce87(0x271) ? 0x10 : 0x22 - _0x3911a1 * 0x2, _0x2a9d45 = _0x550cc9 - 0xe + _0xa77e42 + (_0x113004 === _0x78ce87(0x271) ? 0x6 : 0x0);
            _0x545fd7 += _0x78ce87(0x49c)[_0x78ce87(0x256)](_0x550cc9, 'Q')[_0x78ce87(0x256)](0x36 + _0xd49a3a * _0x52b314 * 0.5, '\x20')['concat'](_0x550cc9 - 0x1c, '\x20')[_0x78ce87(0x256)](0x36 + _0xd49a3a * _0x52b314, '\x20')[_0x78ce87(0x256)](_0x2a9d45, 'Q')[_0x78ce87(0x256)](0x36 + _0xd49a3a * _0x52b314 * 0.45, '\x20')[_0x78ce87(0x256)](_0x550cc9 - 0x10, _0x78ce87(0x363))['concat'](_0x550cc9 - 0x7, 'Z\x22\x20fill=\x22')['concat'](_0x5030d9, _0x78ce87(0x49e))[_0x78ce87(0x256)](_0x38e6e4, _0x78ce87(0x49b)) + _0x19381b('M54\x20'[_0x78ce87(0x256)](_0x550cc9 - 0x3, 'Q')[_0x78ce87(0x256)](0x36 + _0xd49a3a * _0x52b314 * 0.48, '\x20')[_0x78ce87(0x256)](_0x550cc9 - 0x16, '\x20')[_0x78ce87(0x256)](0x36 + _0xd49a3a * _0x52b314, '\x20')[_0x78ce87(0x256)](_0x2a9d45), '#d3e8a0', 0.7);
        }
        const _0x238d87 = {
            'bud': _0x78ce87(0x2d9),
            'budbig': _0x78ce87(0x15a),
            'bloom': _0x78ce87(0x2d2),
            'ripe': _0x78ce87(0x24d),
            'wilt': _0x78ce87(0x33c),
            'wither': '#a8884a'
        }[_0x113004];
        if (_0x238d87)
            _0x545fd7 += [
                -0xc,
                -0x6,
                0x0,
                0x6,
                0xc
            ][_0x78ce87(0x465)](_0x5b33fe => _0x19381b('M'[_0x78ce87(0x256)](_0x476205 ? 0x3c : 0x36, '\x20')[_0x78ce87(0x256)](_0x359a7a, 'q')[_0x78ce87(0x256)](_0x5b33fe * 0.3, _0x78ce87(0x144))[_0x78ce87(0x256)](_0x5b33fe, '\x20')[_0x78ce87(0x256)](_0x476205 ? -0x2 : -0x10 + Math[_0x78ce87(0x10a)](_0x5b33fe) / 0x2), _0x238d87, 0x2))[_0x78ce87(0x427)]('');
        const _0x2b55c8 = (_0x3f5035, _0x4880e1, _0x54f64d, _0x4a740d) => {
            const _0x42e559 = _0x78ce87;
            let _0x58ff19 = '';
            if (_0x4a740d)
                for (let _0x262bba = 0x0; _0x262bba < 0x6; _0x262bba++)
                    for (let _0x46fa63 = -0x1; _0x46fa63 <= 0x1; _0x46fa63++)
                        _0x58ff19 += _0xec5ba4(_0x46fa63 * 3.6, -0xc + _0x262bba * 4.4, 1.9, 2.3, _0x262bba % 0x2 === _0x46fa63 * _0x46fa63 ? _0x42e559(0x1e7) : '#f2b50c');
            return _0x42e559(0x3ad)[_0x42e559(0x256)](_0x3f5035, '\x20')[_0x42e559(0x256)](_0x4880e1, ')\x20rotate(')['concat'](_0x54f64d, _0x42e559(0x111))[_0x42e559(0x256)](_0xec5ba4(0x0, 0x0, 0x7, 0x11, _0x4a740d ? _0x42e559(0x39a) : _0x42e559(0x483)))[_0x42e559(0x256)](_0x58ff19, _0x42e559(0x3f7))['concat'](_0x476205 ? _0x5030d9 : _0x42e559(0x155), _0x42e559(0x231))[_0x42e559(0x256)](_0x19381b(_0x42e559(0x324), _0x4a740d ? _0x42e559(0x2b1) : '#f4b6c8', 0x1), _0x42e559(0x4d2));
        };
        if (_0x113004 === _0x78ce87(0x2d1))
            _0x545fd7 += _0x2b55c8(0x2a, 0x46, -0x1c, ![]);
        if (_0x113004 === _0x78ce87(0x170))
            _0x545fd7 += _0x2b55c8(0x29, 0x46, -0x1c, ![]) + _0x2b55c8(0x44, 0x3a, 0x1c, ![]);
        if (_0x113004 === _0x78ce87(0x409))
            _0x545fd7 += _0x2b55c8(0x27, 0x46, -0x1e, !![]) + _0x2b55c8(0x46, 0x38, 0x1e, !![]);
        if (_0x113004 === 'wilt' || _0x113004 === _0x78ce87(0x3c4))
            _0x545fd7 += _0x2b55c8(0x28, 0x54, -0x46, _0x113004 === _0x78ce87(0x432));
        return _0x545fd7;
    }
    const _0x148c62 = (_0x446afe, _0x3dabea, _0x3c7d07, _0x4dca6e = 'url(#fred)') => _0xd1e6d3(0x3ad)[_0xd1e6d3(0x256)](_0x446afe, '\x20')[_0xd1e6d3(0x256)](_0x3dabea, _0xd1e6d3(0x470))[_0xd1e6d3(0x256)](_0x3c7d07 / 0xa, _0xd1e6d3(0x366))[_0xd1e6d3(0x256)](_0x4dca6e, _0xd1e6d3(0x231))[_0xd1e6d3(0x256)]([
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
    ][_0xd1e6d3(0x465)](_0xcb5924 => _0xec5ba4(_0xcb5924[0x0], _0xcb5924[0x1], 0.8, 1.3, _0xd1e6d3(0x2d2)))[_0xd1e6d3(0x427)](''), _0xd1e6d3(0x493));
    function _0x1e35b3(_0x4a7493) {
        const _0x3090e2 = _0xd1e6d3;
        const _0x2e2bf8 = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0x4a7493] || 'fl';
        const _0x2dac7f = {
            'wilt': _0x3090e2(0x396),
            'wither': _0x3090e2(0x408),
            'dead': '#6e5a3c'
        }[_0x4a7493] || _0x3090e2(0x14b);
        const _0x3e8dc6 = {
            'seedling': 0.5,
            'young': 0.7,
            'grow': 0.85,
            'dead': 0.7,
            'wither': 0.85
        }[_0x4a7493] || 0x1;
        const _0x3cd6db = _0x4a7493 === _0x3090e2(0x271) ? [
            [
                -0xc,
                0x5a
            ],
            [
                0xc,
                0x58
            ]
        ] : _0x4a7493 === _0x3090e2(0x423) ? [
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
        const _0x580d86 = {
            'wilt': 0xc,
            'wither': 0x14,
            'dead': 0x1a
        }[_0x4a7493] || 0x0;
        let _0x3f3071 = '';
        _0x3cd6db['forEach'](([_0x555eb0, _0x5e6f67]) => {
            const _0x28c05a = _0x3090e2;
            const _0x32fb24 = 0x36 + _0x555eb0, _0x1ab671 = Math[_0x28c05a(0x4b3)](0x66, _0x5e6f67 + _0x580d86);
            _0x3f3071 += _0x19381b(_0x28c05a(0x26f)[_0x28c05a(0x256)](0x36 + _0x555eb0 * 0.4, '\x20')[_0x28c05a(0x256)](_0x1ab671 - 0x8, '\x20')['concat'](_0x32fb24, '\x20')[_0x28c05a(0x256)](_0x1ab671), _0x2dac7f, 1.8);
            [
                -0x91,
                -0x5a,
                -0x23
            ][_0x28c05a(0x356)](_0x1e5aac => {
                const _0x2d2e30 = _0x28c05a;
                _0x3f3071 += _0x2d2e30(0x2c6)[_0x2d2e30(0x256)](_0x32fb24, '\x20')['concat'](_0x1ab671, _0x2d2e30(0x1f7))[_0x2d2e30(0x256)](_0x1e5aac, _0x2d2e30(0x470))[_0x2d2e30(0x256)](_0x3e8dc6, _0x2d2e30(0x41e))[_0x2d2e30(0x256)](_0x2e2bf8, _0x2d2e30(0x2e5));
            });
        });
        const _0x108611 = [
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
        if (_0x4a7493 === _0x3090e2(0x2c8))
            _0x3f3071 += _0x108611[_0x3090e2(0x34c)](0x0, 0x3)[_0x3090e2(0x465)](_0x445bb1 => _0xec5ba4(_0x445bb1[0x0], _0x445bb1[0x1] - 0x6, 3.5, 4.5, 'url(#fgr)'))[_0x3090e2(0x427)]('');
        if (_0x4a7493 === _0x3090e2(0x2d1))
            _0x3f3071 += _0x108611[_0x3090e2(0x465)](_0x56329e => _0xec5ba4(_0x56329e[0x0], _0x56329e[0x1] - 0x4, 4.5, 0x4, _0x3090e2(0x497)) + _0xec5ba4(_0x56329e[0x0], _0x56329e[0x1], 3.5, 0x3, _0x3090e2(0x1ad)))[_0x3090e2(0x427)]('');
        if (_0x4a7493 === _0x3090e2(0x170))
            _0x3f3071 += _0x108611['map'](_0x5ad1fb => _0x5aaac0(_0x5ad1fb[0x0], _0x5ad1fb[0x1] - 0x4, _0x3090e2(0x497), _0x3090e2(0x45b), 0x5))['join']('');
        if (_0x4a7493 === _0x3090e2(0x409))
            _0x3f3071 += _0x108611['map'](_0xa9363a => _0x148c62(_0xa9363a[0x0], _0xa9363a[0x1], 0x8))[_0x3090e2(0x427)]('');
        if (_0x4a7493 === _0x3090e2(0x432))
            _0x3f3071 += _0x148c62(0x20, 0x66, 0x6) + _0x148c62(0x4a, 0x67, 0x6);
        if (_0x4a7493 === _0x3090e2(0x3c4) || _0x4a7493 === _0x3090e2(0x438))
            _0x3f3071 += _0x148c62(0x22, 0x6a, 4.5, _0x3090e2(0x494)) + _0x148c62(0x4a, 0x6b, 0x4, _0x3090e2(0x13d));
        return _0x3f3071;
    }
    const _0x125549 = (_0x3bb8ac, _0x4330ce, _0x14886d, _0x2ff73f, _0x553e06) => Array[_0xd1e6d3(0x499)]({ 'length': 0x5 }, (_0x4cfd13, _0x26ec66) => {
        const _0x248bfa = _0xd1e6d3;
        const _0x4b46f8 = (_0x26ec66 - 0x2) * _0x14886d / 4.6;
        return _0x248bfa(0x2c6)[_0x248bfa(0x256)](_0x3bb8ac + _0x4b46f8, '\x20')[_0x248bfa(0x256)](_0x4330ce + Math['abs'](_0x26ec66 - 0x2), _0x248bfa(0x1f7))['concat']((_0x26ec66 - 0x2) * -0x10, ')\x22\x20d=\x22M-2.4-1Q-3.6\x208\x201.5\x2014Q4.5\x2013\x203.6\x2010Q1.6\x206\x202.4-1Z\x22\x20fill=\x22')[_0x248bfa(0x256)](_0x2ff73f, '\x22\x20stroke=\x22')[_0x248bfa(0x256)](_0x553e06, _0x248bfa(0x158));
    })[_0xd1e6d3(0x427)]('') + _0xd1e6d3(0x2a9)[_0xd1e6d3(0x256)](_0x3bb8ac - _0x14886d / 2.4, '\x20')[_0xd1e6d3(0x256)](_0x4330ce, 'Q')[_0xd1e6d3(0x256)](_0x3bb8ac, '\x20')[_0xd1e6d3(0x256)](_0x4330ce - 0x5, '\x20')['concat'](_0x3bb8ac + _0x14886d / 2.4, '\x20')[_0xd1e6d3(0x256)](_0x4330ce, _0xd1e6d3(0x1c8));
    const _0x814200 = (_0x3cd0bd, _0x35ee97, _0x2a5915) => _0xd1e6d3(0x3ad)[_0xd1e6d3(0x256)](_0x3cd0bd, '\x20')[_0xd1e6d3(0x256)](_0x35ee97, _0xd1e6d3(0x470))[_0xd1e6d3(0x256)](_0x2a5915, _0xd1e6d3(0x2ec));
    function _0x563b03(_0x38c662) {
        const _0xadef28 = _0xd1e6d3;
        const _0x2f4326 = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0x38c662] || 'fl';
        const _0x12026b = {
            'wilt': 0x1c,
            'wither': 0x2d,
            'dead': 0x3e
        }[_0x38c662] || 0x0;
        const _0x40d5fa = {
            'seedling': 0x5a,
            'young': 0x50,
            'grow': 0x40,
            'tall': 0x2e,
            'dead': 0x3c
        }[_0x38c662] || 0x28;
        const _0x92e4a3 = {
            'seedling': 0.4,
            'young': 0.62,
            'grow': 0.85,
            'dead': 0.75
        }[_0x38c662] || 0x1;
        const _0x1982ab = (_0x366e1e, _0x8d8878) => {
            const _0x588c2e = _0x3888;
            const _0x58816c = _0x366e1e + (_0x366e1e < 0x0 ? -_0x12026b : _0x12026b);
            return _0x588c2e(0x412)['concat'](_0x40d5fa + 0x2, _0x588c2e(0x1f7))[_0x588c2e(0x256)](_0x58816c, _0x588c2e(0x470))['concat'](_0x8d8878, ')\x22><path\x20d=\x22M0\x200C-7-5-14-14-13-24L-7-23L-13-30C-12-40-6-47\x200-50C7-46\x2013-38\x2013-31L7-28L13-24C14-13\x207-5\x200\x200Z\x22\x20fill=\x22url(#')[_0x588c2e(0x256)](_0x2f4326, _0x588c2e(0x4a3))['concat'](_0x19381b(_0x588c2e(0x3b7), '#d8ee9c', 0.9), _0x588c2e(0x4d2));
        };
        const _0x3be55a = _0x38c662 === _0xadef28(0x438) ? _0xadef28(0x1d7) : '#9ab552';
        let _0x133bea = _0x1982ab(-0x1c, _0x92e4a3) + _0x1982ab(0x18, _0x92e4a3) + '<path\x20d=\x22M'['concat'](0x36 - 0x7 * _0x92e4a3, _0xadef28(0x2dd))[_0xadef28(0x256)](0x36 - 0x3 * _0x92e4a3, '\x20')[_0xadef28(0x256)]((0x6c + _0x40d5fa) / 0x2, '\x20')[_0xadef28(0x256)](0x36 - 2.5 * _0x92e4a3, '\x20')[_0xadef28(0x256)](_0x40d5fa, 'H')[_0xadef28(0x256)](0x36 + 2.5 * _0x92e4a3, 'Q')[_0xadef28(0x256)](0x36 + 0x3 * _0x92e4a3, '\x20')[_0xadef28(0x256)]((0x6c + _0x40d5fa) / 0x2, '\x20')[_0xadef28(0x256)](0x36 + 0x7 * _0x92e4a3, _0xadef28(0x168))[_0xadef28(0x256)](_0x3be55a, '\x22\x20stroke=\x22#5f7530\x22\x20stroke-width=\x220.8\x22/>') + _0x19381b('M'['concat'](0x36 - 0x3 * _0x92e4a3, _0xadef28(0x3c1))[_0xadef28(0x256)]((0x6c + _0x40d5fa) / 0x2 + 0x8, _0xadef28(0x3c7))[_0xadef28(0x256)](_0x40d5fa + 0x8), _0xadef28(0x403), 1.2);
        (_0x38c662 === _0xadef28(0x271) ? [
            -0x37,
            0x37
        ] : _0x38c662 === 'young' ? [
            -0x3e,
            0x0,
            0x3e
        ] : [
            -0x4e,
            -0x34,
            0x34,
            0x4e
        ])['forEach'](_0x39dce9 => {
            _0x133bea += _0x1982ab(_0x39dce9, _0x92e4a3);
        });
        if (_0x38c662 === _0xadef28(0x473) || _0x38c662 === _0xadef28(0x135))
            _0x133bea += _0xadef28(0x49c)[_0xadef28(0x256)](_0x40d5fa, _0xadef28(0x40b));
        const _0x2f1808 = _0x215797 => _0x19381b(_0x215797, _0xadef28(0x3b5), 0x4);
        if (_0x38c662 === _0xadef28(0x2c8))
            _0x133bea += _0x2f1808(_0xadef28(0x1bf)[_0xadef28(0x256)](_0x40d5fa, _0xadef28(0x4b0))) + _0x814200(0x44, _0x40d5fa - 0x9, 0.65);
        if (_0x38c662 === 'budbig')
            _0x133bea += _0x2f1808(_0xadef28(0x1bf)[_0xadef28(0x256)](_0x40d5fa, _0xadef28(0x36b))) + _0x814200(0x47, _0x40d5fa + 0xb, 1.3);
        if (_0x38c662 === _0xadef28(0x170))
            _0x133bea += _0x2f1808(_0xadef28(0x1bf)[_0xadef28(0x256)](_0x40d5fa, _0xadef28(0x447))[_0xadef28(0x256)](_0x40d5fa + 0x28)) + _0x125549(0x45, _0x40d5fa + 0xe, 0x14, _0xadef28(0x1c9), _0xadef28(0x4ab)) + _0x125549(0x45, _0x40d5fa + 0x1b, 0x10, _0xadef28(0x451), _0xadef28(0x4ab)) + [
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
            ][_0xadef28(0x465)](_0x5800c1 => _0xec5ba4(_0x5800c1[0x0], _0x40d5fa + _0x5800c1[0x1], 0x2, 0x3, _0xadef28(0x283)))[_0xadef28(0x427)]('') + _0x814200(0x45, _0x40d5fa + 0x28, 0.9);
        const _0x3d4cb3 = (_0x38d7fd, _0x108fab, _0x51c7a6) => _0x2f1808(_0xadef28(0x1bf)[_0xadef28(0x256)](_0x40d5fa, _0xadef28(0x447))['concat'](_0x40d5fa + 0xe + _0x51c7a6 * 0xc)) + Array[_0xadef28(0x499)]({ 'length': _0x51c7a6 }, (_0x410b47, _0x3c3c45) => _0x125549(0x45, _0x40d5fa + 0xd + _0x3c3c45 * 0xc, 0x24 - _0x3c3c45 * 0x4, _0x38d7fd, _0x108fab))['join']('');
        if (_0x38c662 === _0xadef28(0x409))
            _0x133bea += _0x3d4cb3(_0xadef28(0x211), '#9a6a00', 0x4) + _0x814200(0x45, _0x40d5fa + 0x3e, 0.45) + [
                [
                    0x5c,
                    _0x40d5fa + 0xa
                ],
                [
                    0x2e,
                    _0x40d5fa + 0x22
                ],
                [
                    0x58,
                    _0x40d5fa + 0x2c
                ]
            ][_0xadef28(0x465)](_0x42fcaf => _0xadef28(0x2f7)[_0xadef28(0x256)](_0x42fcaf[0x0], '\x20')['concat'](_0x42fcaf[0x1] - 0x6, 'l1.7\x204.3\x204.3\x201.7-4.3\x201.7-1.7\x204.3-1.7-4.3-4.3-1.7\x204.3-1.7Z\x22\x20fill=\x22#fff\x22\x20stroke=\x22#ffc21a\x22\x20stroke-width=\x220.8\x22/>'))[_0xadef28(0x427)]('');
        if (_0x38c662 === _0xadef28(0x432))
            _0x133bea += _0x3d4cb3(_0xadef28(0x28d), _0xadef28(0x1f4), 0x3);
        if (_0x38c662 === _0xadef28(0x3c4))
            _0x133bea += _0x3d4cb3('#6e4a1c', _0xadef28(0x4c9), 0x2);
        return _0x133bea;
    }
    const _0x35bbc6 = (_0xdfc95c, _0x5b2ab6, _0x1ccb0d, _0x5429e9 = 3.2) => _0xd1e6d3(0x3f9)['concat'](_0xdfc95c, _0xd1e6d3(0x323))['concat'](_0x5b2ab6, _0xd1e6d3(0x194))[_0xd1e6d3(0x256)](_0x5429e9, '\x22\x20fill=\x22')[_0xd1e6d3(0x256)](_0x1ccb0d, _0xd1e6d3(0x185))[_0xd1e6d3(0x256)](_0xdfc95c - _0x5429e9 * 0.3, _0xd1e6d3(0x323))[_0xd1e6d3(0x256)](_0x5b2ab6 - _0x5429e9 * 0.35, '\x22\x20r=\x22')[_0xd1e6d3(0x256)](_0x5429e9 * 0.28, _0xd1e6d3(0x1e1));
    function _0x55f312(_0x4f8b09) {
        const _0x529546 = _0xd1e6d3;
        const _0x53033f = {
            'wilt': 'fw',
            'wither': 'fd',
            'dead': 'fd'
        }[_0x4f8b09] || 'fl';
        const _0x50f681 = (_0x1ab364, _0x2a0c2a, _0x1a7a96, _0xb009a2) => _0x529546(0x3ad)[_0x529546(0x256)](_0x1ab364, '\x20')[_0x529546(0x256)](_0x2a0c2a, ')\x20rotate(')[_0x529546(0x256)](_0x1a7a96, _0x529546(0x470))[_0x529546(0x256)](_0xb009a2, _0x529546(0x164))[_0x529546(0x256)](_0x53033f, _0x529546(0x322))[_0x529546(0x256)](_0x19381b('M1\x200H18', '#c4e290', 0.6), '</g>');
        if (_0x4f8b09 === 'seedling')
            return _0x19381b('M54\x20108V86', _0x529546(0x389), 2.5) + _0x50f681(0x36, 0x5e, 0xc3, 0.8) + _0x50f681(0x36, 0x5e, -0xf, 0.8) + _0x50f681(0x36, 0x56, 0xe1, 0.7) + _0x50f681(0x36, 0x56, -0x2d, 0.7);
        const _0x301a79 = [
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
        const _0x3d34f2 = _0x4f8b09 === _0x529546(0x423) ? [
            [
                0x5e,
                0x14
            ],
            [
                0x50,
                0xf
            ]
        ] : _0x4f8b09 === _0x529546(0x473) ? [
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
        ] : _0x301a79;
        const _0x122663 = _0x3d34f2[_0x3d34f2[_0x529546(0x37c)] - 0x1][0x0] - 0x10;
        const _0x2495f4 = ([_0x18d2b7, _0x31a1bd], _0x1584e2) => ({
            'x': _0x526f7f => 0x36 + _0x1584e2 * _0x31a1bd * _0x526f7f,
            'y': _0x3c0fb3 => _0x18d2b7 - 0xc + 0x18 * _0x3c0fb3 * _0x3c0fb3 - 0x4 * _0x3c0fb3
        });
        let _0x363414 = _0x19381b(_0x529546(0x254)[_0x529546(0x256)](_0x122663), _0x529546(0x389), 4.5);
        _0x3d34f2['forEach'](_0x399397 => [
            -0x1,
            0x1
        ]['forEach'](_0x400ae7 => {
            const _0x541100 = _0x529546;
            const _0x15fc4c = _0x2495f4(_0x399397, _0x400ae7);
            _0x363414 += _0x19381b('M54\x20'[_0x541100(0x256)](_0x15fc4c['y'](0x0), 'Q')[_0x541100(0x256)](_0x15fc4c['x'](0.5), '\x20')['concat'](_0x15fc4c['y'](0x0) - 0x8, '\x20')['concat'](_0x15fc4c['x'](0x1), '\x20')[_0x541100(0x256)](_0x15fc4c['y'](0x1)), _0x541100(0x353), 0x2);
            if (_0x4f8b09 === _0x541100(0x438))
                return;
            (_0x4f8b09 === 'wither' ? [
                0.6,
                0x1
            ] : [
                0.3,
                0.65,
                0x1
            ])[_0x541100(0x356)](_0x5c1162 => {
                const _0x403b43 = _0x400ae7 > 0x0 ? 0x0 : 0xb4;
                _0x363414 += _0x50f681(_0x15fc4c['x'](_0x5c1162), _0x15fc4c['y'](_0x5c1162) - 0x3, _0x403b43 - _0x400ae7 * 0x37, 0.85) + _0x50f681(_0x15fc4c['x'](_0x5c1162), _0x15fc4c['y'](_0x5c1162) - 0x1, _0x403b43 + _0x400ae7 * 0x28, 0.85);
            });
        }));
        if (_0x4f8b09 !== _0x529546(0x438))
            _0x363414 += _0x50f681(0x36, _0x122663 + 0x4, -0x7d, 0.8) + _0x50f681(0x36, _0x122663 + 0x4, -0x37, 0.8);
        const _0x564bd6 = (_0x1cdd17, _0x4d26fe) => _0x3d34f2['map'](_0x3d839c => [
            -0x1,
            0x1
        ][_0x529546(0x465)](_0x3de2a3 => {
            const _0x4533f0 = _0x529546;
            const _0x4908ac = _0x2495f4(_0x3d839c, _0x3de2a3);
            return _0x4d26fe[_0x4533f0(0x465)](_0x216356 => _0x1cdd17(_0x4908ac['x'](_0x216356), _0x4908ac['y'](_0x216356) - 0x2))[_0x4533f0(0x427)]('');
        })[_0x529546(0x427)](''))[_0x529546(0x427)]('');
        if (_0x4f8b09 === _0x529546(0x2c8))
            _0x363414 += _0x564bd6((_0x2aae7d, _0x54a686) => [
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
            ]['map'](([_0x4dcfdb, _0xb29f4c]) => '<circle\x20cx=\x22'[_0x529546(0x256)](_0x2aae7d + _0x4dcfdb, '\x22\x20cy=\x22')['concat'](_0x54a686 + _0xb29f4c, _0x529546(0x46c)))[_0x529546(0x427)](''), [
                0.45,
                0.85
            ]);
        if (_0x4f8b09 === _0x529546(0x2d1))
            _0x363414 += _0x564bd6((_0x47c29e, _0x12c863) => [
                -0x23,
                0x0,
                0x23
            ]['map'](_0x3b84ea => _0x529546(0x2c6)[_0x529546(0x256)](_0x47c29e, '\x20')[_0x529546(0x256)](_0x12c863 + 0x2, _0x529546(0x1f7))[_0x529546(0x256)](_0x3b84ea, _0x529546(0x2ef)))[_0x529546(0x427)](''), [
                0.45,
                0.85
            ]);
        if (_0x4f8b09 === _0x529546(0x170))
            _0x363414 += _0x564bd6((_0x1ad72e, _0x390843) => _0x5aaac0(_0x1ad72e - 0x3, _0x390843, _0x529546(0x497), _0x529546(0x348), 0x3) + _0x5aaac0(_0x1ad72e + 0x3, _0x390843 + 0x2, _0x529546(0x497), _0x529546(0x348), 2.6), [
                0.25,
                0.55,
                0.85
            ]);
        if (_0x4f8b09 === _0x529546(0x409))
            _0x363414 += _0x564bd6((_0x1b1812, _0x1fa663) => [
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
            ][_0x529546(0x465)](([_0x26a997, _0x2b7bae], _0x408c65) => _0x35bbc6(_0x1b1812 + _0x26a997, _0x1fa663 + _0x2b7bae, _0x408c65 === 0x1 && _0x1b1812 > 0x36 ? _0x529546(0x3ef) : _0x529546(0x2be), 0x4))[_0x529546(0x427)](''), [
                0.28,
                0.6,
                0.92
            ]);
        if (_0x4f8b09 === _0x529546(0x432))
            _0x363414 += _0x564bd6((_0x504f35, _0x54633e) => _0x35bbc6(_0x504f35, _0x54633e + 0x3, '#a8481c'), [
                0.4,
                0.8
            ]);
        if (_0x4f8b09 === _0x529546(0x3c4) || _0x4f8b09 === _0x529546(0x438))
            _0x363414 += [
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
            ][_0x529546(0x465)](_0x47a176 => _0x35bbc6(_0x47a176[0x0], _0x47a176[0x1], '#4a2214', 2.8))[_0x529546(0x427)]('');
        return _0x363414;
    }
    function _0x299e51(_0x176b94) {
        const _0x8fc6ef = _0xd1e6d3;
        if (_0x176b94 === _0x8fc6ef(0x271))
            return _0x19381b('M54\x20108Q52\x2096\x2055\x2082', _0x8fc6ef(0x389), 0x3) + _0x4fbc18(0x36, 0x5a, -0.6, '#5aad3a', 0xf) + _0x4fbc18(0x37, 0x54, 0.6, '#6cc04a', -0x1e);
        if (_0x176b94 === _0x8fc6ef(0x423))
            return _0x19381b(_0x8fc6ef(0x4bf), _0x8fc6ef(0x389), 3.5) + [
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
            ][_0x8fc6ef(0x465)](([_0x4fb11a, _0x4a9017]) => _0x3f4e9e(_0x4fb11a, _0x4a9017, 0x9, 'fl', 0x8))[_0x8fc6ef(0x427)]('');
        const _0x14be41 = '<path\x20d=\x22M43\x20111Q53\x20100\x2049\x2088Q47\x2074\x2052\x2064L60\x2070Q56\x2082\x2060\x2092Q60\x20104\x2069\x20111Q58\x20107\x2055\x20111Z\x22\x20fill=\x22url(#fbark)\x22/>';
        const _0x14a52a = _0x19381b('M54\x2076Q40\x2070\x2022\x2056M56\x2072Q72\x2066\x2088\x2052M55\x2068Q48\x2050\x2052\x2026', _0x8fc6ef(0x173), 0x4) + _0x19381b(_0x8fc6ef(0x1ef), _0x8fc6ef(0x29e), 0x2);
        if (_0x176b94 === _0x8fc6ef(0x438))
            return _0x14be41 + _0x14a52a;
        const _0x3d256c = [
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
        const _0xeb6bb3 = [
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
        const _0x111c8b = (_0x552e2, _0x43e9a9, _0x4613cb) => _0xeb6bb3['map'](([_0x288302, _0x50d084, _0x4457db], _0x591674) => Array[_0x8fc6ef(0x499)]({ 'length': _0x552e2 }, (_0x3a9799, _0x19dfad) => {
            const _0x3b93b0 = _0x8fc6ef;
            const _0x36f618 = _0x4457db * Math[_0x3b93b0(0x20b)]((_0x19dfad + 0.5) / _0x552e2), _0x388a48 = _0x19dfad * 2.39996 + _0x591674;
            return _0x5aaac0(+(_0x288302 + _0x36f618 * Math[_0x3b93b0(0x484)](_0x388a48))[_0x3b93b0(0x4aa)](0x1), +(_0x50d084 + _0x36f618 * Math[_0x3b93b0(0x3b1)](_0x388a48) * 0.85)[_0x3b93b0(0x4aa)](0x1), _0x4613cb[(_0x19dfad + _0x591674) % _0x4613cb[_0x3b93b0(0x37c)]], _0x3b93b0(0x119), _0x43e9a9);
        })[_0x8fc6ef(0x427)](''))[_0x8fc6ef(0x427)]('');
        const _0x4cacb0 = _0x1a2fd9 => _0xeb6bb3[_0x8fc6ef(0x465)](_0x35aa61 => _0x8fc6ef(0x3f9)[_0x8fc6ef(0x256)](_0x35aa61[0x0], _0x8fc6ef(0x323))['concat'](_0x35aa61[0x1], _0x8fc6ef(0x194))['concat'](_0x35aa61[0x2] * 0.8, _0x8fc6ef(0x377)))[_0x8fc6ef(0x427)]('') + _0xeb6bb3[_0x8fc6ef(0x465)](_0x174cd8 => _0x3f4e9e(_0x174cd8[0x0], _0x174cd8[0x1], _0x174cd8[0x2], 'fl', _0x1a2fd9))[_0x8fc6ef(0x427)]('');
        if (_0x176b94 === _0x8fc6ef(0x473))
            return _0x14be41 + '<g\x20transform=\x22translate(54\x2072)\x20scale(0.65)\x20translate(-54\x20-72)\x22>'['concat'](_0x14a52a)['concat'](_0x4cacb0(0xe), _0x8fc6ef(0x4d2));
        if (_0x176b94 === _0x8fc6ef(0x135))
            return _0x14be41 + _0x14a52a + _0x4cacb0(0x12);
        if (_0x176b94 === _0x8fc6ef(0x2c8))
            return _0x14be41 + _0x14a52a + _0x3d256c[_0x8fc6ef(0x465)](([_0x2cb170, _0x55ad91]) => [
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
            ][_0x8fc6ef(0x465)](([_0x207f5e, _0x4f7c95]) => _0xec5ba4(_0x2cb170 + _0x207f5e, _0x55ad91 + _0x4f7c95, 2.2, 2.8, _0x8fc6ef(0x239)))[_0x8fc6ef(0x427)](''))[_0x8fc6ef(0x427)]('');
        if (_0x176b94 === _0x8fc6ef(0x2d1))
            return _0x14be41 + _0x14a52a + _0x3d256c[_0x8fc6ef(0x465)](([_0x3d7b01, _0x1de57c]) => [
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
            ][_0x8fc6ef(0x465)](([_0x101152, _0x240140]) => _0xec5ba4(_0x3d7b01 + _0x101152, _0x1de57c + _0x240140, 3.6, 4.4, '#f2649a') + _0xec5ba4(_0x3d7b01 + _0x101152 - 0x1, _0x1de57c + _0x240140 - 0x1, 0x1, 1.8, '#ffc1d8') + _0xec5ba4(_0x3d7b01 + _0x101152, _0x1de57c + _0x240140 + 3.6, 2.4, 1.4, _0x8fc6ef(0x10d)))['join'](''))[_0x8fc6ef(0x427)]('');
        if (_0x176b94 === _0x8fc6ef(0x170))
            return _0x14be41 + _0x14a52a + _0x3d256c[_0x8fc6ef(0x465)](([_0x4fea22, _0xd3dd42]) => _0x5aaac0(_0x4fea22 - 0x4, _0xd3dd42, '#ffc1d8', _0x8fc6ef(0x119), 4.2) + _0x5aaac0(_0x4fea22 + 0x5, _0xd3dd42 - 0x3, _0x8fc6ef(0x1a6), _0x8fc6ef(0x119), 3.6) + _0x5aaac0(_0x4fea22 + 0x1, _0xd3dd42 + 0x5, '#ff9fc0', '#c93b6e', 3.2))[_0x8fc6ef(0x427)]('');
        if (_0x176b94 === 'wilt')
            return _0x14be41 + _0x14a52a + _0x111c8b(0x5, 2.8, [
                _0x8fc6ef(0x43b),
                _0x8fc6ef(0x3ca)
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
            ]['map'](_0x19c4de => _0xec5ba4(_0x19c4de[0x0], _0x19c4de[0x1], 0x3, 1.6, '#c99a94'))[_0x8fc6ef(0x427)]('');
        if (_0x176b94 === 'wither')
            return _0x14be41 + _0x14a52a + _0x3d256c[_0x8fc6ef(0x465)](([_0x3fe508, _0x36f5ec]) => _0x5aaac0(_0x3fe508, _0x36f5ec, _0x8fc6ef(0x17a), '#6a4430', 2.8))[_0x8fc6ef(0x427)]('') + [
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
            ][_0x8fc6ef(0x465)](_0x3080fc => _0xec5ba4(_0x3080fc[0x0], _0x3080fc[0x1], 0x3, 1.6, _0x8fc6ef(0x2c5)))[_0x8fc6ef(0x427)]('');
        const _0x5b7b4b = [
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
        ]['map'](([_0x21ea63, _0x434ea0]) => _0x19381b('M'['concat'](_0x21ea63, '\x20')['concat'](_0x434ea0 - 0xa, _0x8fc6ef(0x1bd)), _0x8fc6ef(0x161), 0x1) + [
            0x0,
            0x9,
            0x12,
            0x1b
        ][_0x8fc6ef(0x465)]((_0xe7eb02, _0x2b66b3) => _0x5aaac0(_0x21ea63 + (_0x2b66b3 % 0x2 ? 0x2 : -0x1), _0x434ea0 + _0xe7eb02, _0x2b66b3 % 0x2 ? _0x8fc6ef(0x1b1) : _0x8fc6ef(0x2f0), _0x8fc6ef(0x119), 0x3 - _0x2b66b3 * 0.3))[_0x8fc6ef(0x427)](''))['join']('');
        const _0x4390ea = [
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
        ][_0x8fc6ef(0x465)](([_0x3b752a, _0x2c2dc7], _0x1ebbfa) => _0xec5ba4(_0x3b752a, _0x2c2dc7, 3.2, 1.8, _0x1ebbfa % 0x2 ? _0x8fc6ef(0x2f0) : _0x8fc6ef(0x1b1), _0x1ebbfa * 0x28))['join']('');
        return _0x14be41 + _0x14a52a + _0xeb6bb3[_0x8fc6ef(0x465)](_0x1c8235 => _0x8fc6ef(0x3f9)[_0x8fc6ef(0x256)](_0x1c8235[0x0], _0x8fc6ef(0x323))[_0x8fc6ef(0x256)](_0x1c8235[0x1], _0x8fc6ef(0x194))[_0x8fc6ef(0x256)](_0x1c8235[0x2], '\x22\x20fill=\x22#ff9fc0\x22/>'))[_0x8fc6ef(0x427)]('') + _0x111c8b(0xc, 0x4, [
            _0x8fc6ef(0x28b),
            _0x8fc6ef(0x12d),
            _0x8fc6ef(0x3f4),
            _0x8fc6ef(0x3a7)
        ]) + _0x5b7b4b + _0x4390ea;
    }
    function _0x50cfb4(_0x1b958f, _0x17694b) {
        const _0x2ef3cf = _0xd1e6d3;
        const _0x389938 = (_0x555f9c, _0x4b7d49) => _0x1b958f === 'corn' ? _0xec5ba4(_0x555f9c, _0x4b7d49, 0x9, 0x13, _0x2ef3cf(0x3d4)) + [
            -0x9,
            -0x3,
            0x3,
            0x9
        ]['map'](_0x2b6893 => _0x19381b('M'[_0x2ef3cf(0x256)](_0x555f9c - 0x6, '\x20')[_0x2ef3cf(0x256)](_0x4b7d49 + _0x2b6893, 'H')[_0x2ef3cf(0x256)](_0x555f9c + 0x6), _0x2ef3cf(0x2d2), 0x2))['join']('') + _0x2ef3cf(0x2a9)[_0x2ef3cf(0x256)](_0x555f9c, '\x20')[_0x2ef3cf(0x256)](_0x4b7d49 + 0x16, _0x2ef3cf(0x17e)) : _0x1b958f === _0x2ef3cf(0x1d8) ? _0x148c62(_0x555f9c, _0x4b7d49, 0xc) : _0x1b958f === _0x2ef3cf(0x1dc) ? [
            0x0,
            0x1
        ][_0x2ef3cf(0x465)](_0x54170c => _0x125549(_0x555f9c, _0x4b7d49 - 0x8 + _0x54170c * 0x9, 0x1e, '#ffd414', _0x2ef3cf(0x10e)))['join']('') : _0x1b958f === 'coffee' ? [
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
        ][_0x2ef3cf(0x465)](_0x4c9cae => _0x35bbc6(_0x555f9c + _0x4c9cae[0x0], _0x4b7d49 + _0x4c9cae[0x1] + 0x4, _0x2ef3cf(0x2be), 0x5))[_0x2ef3cf(0x427)]('') : _0x1b958f === _0x2ef3cf(0x27c) ? [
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
        ][_0x2ef3cf(0x465)](_0xcb0e22 => _0x5aaac0(_0x555f9c + _0xcb0e22[0x0], _0x4b7d49 + _0xcb0e22[0x1], '#ffc1d8', _0x2ef3cf(0x1ed), 0x6))[_0x2ef3cf(0x427)]('') : _0x1b958f === 'apple' ? _0x32b9d7(_0x555f9c, _0x4b7d49, 0xd) : _0x1b958f === _0x2ef3cf(0x19b) ? _0x12662c(_0x555f9c, _0x4b7d49, 0xd) : _0x1b958f === _0x2ef3cf(0x2f6) ? [
            -0xd,
            -0x7,
            0x7,
            0xd
        ][_0x2ef3cf(0x465)](_0x3f8a80 => _0x19381b('M'['concat'](_0x555f9c, _0x2ef3cf(0x1c6))[_0x2ef3cf(0x256)](_0x555f9c + _0x3f8a80 * 0.3, '\x20')[_0x2ef3cf(0x256)](_0x4b7d49 - 0x12, '\x20')[_0x2ef3cf(0x256)](_0x555f9c + _0x3f8a80, '\x20')[_0x2ef3cf(0x256)](_0x4b7d49 - 0x2), _0x2ef3cf(0x32a), 1.6) + [
            0x0,
            0x1,
            0x2,
            0x3,
            0x4
        ]['map'](_0xd5e994 => _0xec5ba4(_0x555f9c + _0x3f8a80 + (_0xd5e994 % 0x2 ? 0x2 : -0x2), _0x4b7d49 - 0x4 + _0xd5e994 * 0x4, 2.2, 0x4, _0x2ef3cf(0x319), _0xd5e994 % 0x2 ? -0x12 : 0x12))['join'](''))[_0x2ef3cf(0x427)]('') : _0x53b7c1(_0x555f9c, _0x4b7d49, 0.65);
        let _0x286cee = _0x17694b === _0x2ef3cf(0x249) ? _0x389938(0x20, 0x4c) + _0x389938(0x4c, 0x4c) + _0x389938(0x36, 0x40) : _0x389938(0x36, 0x48);
        _0x286cee += _0x2ef3cf(0x293);
        if (_0x17694b === _0x2ef3cf(0x249))
            _0x286cee += [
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
            ][_0x2ef3cf(0x465)](_0x4efb80 => '<path\x20class=\x22farm-spark\x22\x20d=\x22M'[_0x2ef3cf(0x256)](_0x4efb80[0x0], '\x20')[_0x2ef3cf(0x256)](_0x4efb80[0x1] - 0x7, 'l2\x205\x205\x202-5\x202-2\x205-2-5-5-2\x205-2Z\x22\x20fill=\x22#fff3a0\x22/>'))['join']('');
        return _0x286cee;
    }
    function _0x5867d4(_0x5e6a5d, _0x3a8cef) {
        const _0xeeee2c = _0xd1e6d3;
        if (_0x3a8cef === _0xeeee2c(0x249) || _0x3a8cef === _0xeeee2c(0x255))
            return _0x50cfb4(_0x5e6a5d, _0x3a8cef);
        const _0x443be2 = {
            'rice': _0xeeee2c(0x42a),
            'tomato': _0xeeee2c(0x38e),
            'apple': _0xeeee2c(0x449),
            'corn': _0xeeee2c(0x302),
            'strawberry': _0xeeee2c(0x2a3),
            'banana': '#3f2a18',
            'coffee': '#c8a47a',
            'sakura': _0xeeee2c(0x2f2)
        }[_0x5e6a5d] || _0xeeee2c(0x2db);
        if (_0x3a8cef === _0xeeee2c(0x1ae))
            return _0x30f134() + _0xec5ba4(0x36, 0x64, 0x8, 0x6, _0x443be2) + _0xec5ba4(0x33, 0x62, 2.5, 0x2, '#f3e2b8');
        if (_0x3a8cef === _0xeeee2c(0x43d))
            return _0x30f134() + _0xec5ba4(0x36, 0x65, 0x9, 0x6, _0x443be2) + _0x19381b('M54\x2099Q52\x2088\x2061\x2086', '#7cb83a', 0x4);
        if (_0x3a8cef === _0xeeee2c(0x338) && _0x5e6a5d === 'rice')
            return _0x30f134() + [
                'M54\x20107Q50\x2094\x2043\x2088',
                _0xeeee2c(0x43c),
                _0xeeee2c(0x1ce)
            ][_0xeeee2c(0x465)](_0x5326fb => _0x19381b(_0x5326fb, _0xeeee2c(0x1df), 0x3))[_0xeeee2c(0x427)]('');
        if (_0x3a8cef === _0xeeee2c(0x338))
            return _0x30f134() + _0x19381b(_0xeeee2c(0x41f), '#4c9a2a', 4.5) + _0x4fbc18(0x36, 0x5b, -0.65, '#5aad3a', 0xa) + _0x4fbc18(0x36, 0x5b, 0.65, _0xeeee2c(0x1df), -0xa);
        if (_0x3a8cef === _0xeeee2c(0x2e9)) {
            const _0x484aba = _0x5e6a5d === _0xeeee2c(0x47f) ? _0xeeee2c(0x298) : _0x5e6a5d === 'rice' ? [
                0x28,
                0x30,
                0x38,
                0x40
            ][_0xeeee2c(0x465)](_0x11a091 => _0x19381b('M'['concat'](_0x11a091, _0xeeee2c(0x4d1)), _0xeeee2c(0x474), 0x4))[_0xeeee2c(0x427)]('') : _0x19381b(_0xeeee2c(0x47b), _0xeeee2c(0x33e), 4.5) + _0xeeee2c(0x150);
            return _0x30f134() + _0x484aba + _0x4fbc18(0x24, 0x6b, 0.6, '#7d663c') + _0x4fbc18(0x50, 0x6c, -0.5, '#8d7446');
        }
        const _0x4c3499 = {
            'rice': _0x35dd57,
            'tomato': _0x52e120,
            'apple': _0x4bed44,
            'corn': _0x4c070d,
            'strawberry': _0x1e35b3,
            'banana': _0x563b03,
            'coffee': _0x55f312,
            'sakura': _0x299e51
        }[_0x5e6a5d] || _0x33fa78;
        return _0x30f134() + _0x4c3499(_0x3a8cef);
    }
    function _0x77d5c2(_0x14ca8a, _0x56da90, _0x306cbb) {
        const _0x18b140 = _0xd1e6d3;
        return _0x18b140(0x3ad)[_0x18b140(0x256)](_0x14ca8a, _0x18b140(0x2b9))[_0x18b140(0x256)](_0x56da90, _0x18b140(0x1fe))['concat'](_0x306cbb, _0x18b140(0x4d2));
    }
    const _0x3a6e86 = (_0x30a68c, _0x4b2244) => '<g\x20transform=\x22translate('['concat'](_0x30a68c * 0x2, _0xd1e6d3(0x153))[_0xd1e6d3(0x256)](_0x4b2244, '</g>');
    function _0x2672a4(_0x2e8af0, _0x55c6fe) {
        const _0x22a1bf = _0xd1e6d3;
        const _0x283810 = _0x2e8af0 || '';
        const _0xc2e65e = 0x80;
        const _0x667443 = _0x4c0fe8 => _0x22a1bf(0x128)[_0x22a1bf(0x256)](_0x4c0fe8, '\x22\x20stroke=\x22#f1c29b\x22\x20stroke-width=\x222\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/>');
        if (_0x283810[_0x22a1bf(0x141)](_0x22a1bf(0x14a))) {
            return _0x3a6e86(0x87, _0x77d5c2(_0xc2e65e, _0x22a1bf(0x3e1), _0x22a1bf(0x11f)[_0x22a1bf(0x256)](_0x667443('M2-13L8-11'), _0x22a1bf(0x40d))) + [
                0x0,
                0x1,
                0x2
            ][_0x22a1bf(0x465)](_0x22d6f0 => _0x22a1bf(0x495)['concat'](_0x22d6f0 * 0.3, 's\x22\x20cx=\x22')[_0x22a1bf(0x256)](_0xc2e65e + 0xc + _0x22d6f0 * 0x3, _0x22a1bf(0x129)))[_0x22a1bf(0x427)](''));
        }
        if (_0x283810['includes'](_0x22a1bf(0x467))) {
            const _0x1c85de = _0xc2e65e > 0x3c ? _0xc2e65e - 0x24 : _0xc2e65e + 0x24;
            return _0x3a6e86(0x75, _0x77d5c2(_0xc2e65e, _0x22a1bf(0x3a8), ''[_0x22a1bf(0x256)](_0x667443(_0x22a1bf(0x179)), _0x22a1bf(0x48e))) + [
                0x0,
                0x1,
                0x2
            ][_0x22a1bf(0x465)](_0x5c4ffb => '<circle\x20class=\x22farm-drop\x22\x20style=\x22animation-delay:-'[_0x22a1bf(0x256)](_0x5c4ffb * 0.25, _0x22a1bf(0x448))[_0x22a1bf(0x256)](_0xc2e65e + 0x14 + _0x5c4ffb * 0x2, _0x22a1bf(0x323))[_0x22a1bf(0x256)](0x20 + _0x5c4ffb, _0x22a1bf(0x2a0)))[_0x22a1bf(0x427)]('') + _0x77d5c2(_0x1c85de, '#d9730d', ''[_0x22a1bf(0x256)](_0x667443(_0x22a1bf(0x151)), '<path\x20d=\x22M-8-13h5v7h-5Z\x22\x20fill=\x22#c9a86a\x22/>')) + [
                0x0,
                0x1,
                0x2,
                0x3
            ][_0x22a1bf(0x465)](_0x5eef4b => _0x22a1bf(0x159)[_0x22a1bf(0x256)](_0x5eef4b * 0.2, 's\x22\x20cx=\x22')['concat'](_0x1c85de + 0x9 + _0x5eef4b * 0x2, _0x22a1bf(0x323))['concat'](0x1f + _0x5eef4b % 0x2 * 0x2, _0x22a1bf(0x41a)))[_0x22a1bf(0x427)](''));
        }
        if (_0x283810[_0x22a1bf(0x141)](_0x22a1bf(0x1f3))) {
            const _0x5661dd = _0x37406b => '<path\x20d=\x22M'['concat'](_0x37406b, _0x22a1bf(0x148));
            return _0x3a6e86(0x71, _0x22a1bf(0x3bc) + _0x5661dd(0x60) + _0x5661dd(0x68) + _0x77d5c2(0x52, '#7b5ac2', _0x22a1bf(0x11f)[_0x22a1bf(0x256)](_0x667443(_0x22a1bf(0x151)), _0x22a1bf(0x1f9))));
        }
        if (_0x283810[_0x22a1bf(0x141)](_0x22a1bf(0x39d))) {
            return _0x3a6e86(_0xc2e65e, _0x77d5c2(_0xc2e65e, _0x22a1bf(0x18f), '')) + _0x22a1bf(0x16d)[_0x22a1bf(0x256)](_0xc2e65e - 0x11, _0x22a1bf(0x4a7));
        }
        return '';
    }
    function _0x590380(_0x423b1c, _0x3d4ebd) {
        const _0x4ee917 = _0xd1e6d3;
        const _0x15b3b1 = _0x3d4ebd === _0x4ee917(0x249);
        const _0x118ae7 = (_0x5d93d0, _0x530660, _0x132663) => _0x4ee917(0x3d6)[_0x4ee917(0x256)](_0x132663, _0x4ee917(0x3e3))[_0x4ee917(0x256)](_0x77d5c2(_0x5d93d0, _0x530660, _0x4ee917(0x16a)), _0x4ee917(0x4d2));
        const _0x339f1c = _0x1cf27f => '<g\x20transform=\x22translate('['concat'](_0x1cf27f, _0x4ee917(0x11d))[_0x4ee917(0x256)](_0x50cfb4(_0x423b1c, _0x15b3b1 ? _0x4ee917(0x249) : _0x4ee917(0x255)), _0x4ee917(0x4d2));
        const _0x74a999 = _0x15b3b1 ? _0x339f1c(0x69) + _0x339f1c(0x75) + _0x339f1c(0x81) : _0x339f1c(0x75);
        const _0x36c0da = _0x4ee917(0x2e0)['concat'](_0x74a999, _0x4ee917(0x220));
        return _0x36c0da + _0x118ae7(0x8f, '#7b5ac2', 0x0) + (_0x15b3b1 ? _0x118ae7(0x4a, _0x4ee917(0x487), 0.3) : '');
    }
    function _0x59c78a(_0x3af587, _0x1487e8, _0x4e39c8, _0x2fe02b, _0x3665ff) {
        const _0x50d679 = _0xd1e6d3;
        const _0x2f2f9a = parseInt(_0x33131b(new Date())[_0x50d679(0x191)], 0xa);
        const _0x2285a1 = _0x2f2f9a >= 0x12 || _0x2f2f9a < 0x6, _0x1c986c = _0x2f2f9a >= 0x10 && _0x2f2f9a < 0x12;
        const _0x50e415 = _0x2285a1 ? _0x50d679(0x214) : _0x1c986c ? '#ffd9b0' : _0x50d679(0x378);
        const _0x3f09ba = _0x2285a1 ? _0x50d679(0x1b5)[_0x50d679(0x256)](_0x50e415, _0x50d679(0x231)) + [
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
        ][_0x50d679(0x465)]((_0x2b3931, _0x2e6a96) => _0x50d679(0x3cc)[_0x50d679(0x256)](_0x2e6a96 * 0.3, _0x50d679(0x448))['concat'](_0x2b3931[0x0], _0x50d679(0x323))[_0x50d679(0x256)](_0x2b3931[0x1], _0x50d679(0x16b)))[_0x50d679(0x427)]('') : '<circle\x20cx=\x22141\x22\x20cy=\x228\x22\x20r=\x224\x22\x20fill=\x22'[_0x50d679(0x256)](_0x1c986c ? _0x50d679(0x4cc) : _0x50d679(0x22c), _0x50d679(0x260));
        const _0x555239 = _0x1487e8 === _0x50d679(0x249) || _0x1487e8 === 'harvestLate';
        const _0x3fda6b = _0x1b5202['motion'] === _0x50d679(0x444);
        const _0x322032 = _0x555239 ? [
            0x12,
            0x34,
            0x56
        ] : [
            0xe,
            0x28,
            0x42,
            0x5c
        ];
        const _0x5e98a7 = () => _0x1487e8 || _0x50d679(0x1ae);
        const _0x901a6c = _0x322032['map']((_0x33a138, _0xa53fda) => {
            const _0x28b6ae = _0x50d679;
            const _0x500e95 = _0x5e98a7(_0xa53fda);
            if (!_0x500e95)
                return _0x28b6ae(0x429)[_0x28b6ae(0x256)](_0x33a138, '\x22\x20cy=\x2243\x22\x20rx=\x223\x22\x20ry=\x221\x22\x20fill=\x22#5c7f30\x22/>');
            const _0x2b6b9c = [
                'seed',
                _0x28b6ae(0x43d)
            ][_0x28b6ae(0x141)](_0x500e95) ? 1.6 : [
                _0x28b6ae(0x432),
                'wither',
                _0x28b6ae(0x438),
                _0x28b6ae(0x2e9)
            ][_0x28b6ae(0x141)](_0x500e95) ? 1.2 : _0x3af587 === _0x28b6ae(0x2f6) && !_0x555239 ? 1.05 : 0x1;
            const _0x16a993 = 0.75 * (_0x555239 ? 0.6 : 0.45) * _0x2b6b9c * (_0xa53fda % 0x2 ? 0.93 : 0x1);
            const _0x47d43f = _0x500e95 !== _0x28b6ae(0x1ae) && _0x478832[_0x28b6ae(0x141)](_0x500e95) ? _0x28b6ae(0x3de) : '';
            const _0x156ca9 = _0x3fda6b && ![
                'seed',
                _0x28b6ae(0x43d),
                _0x28b6ae(0x2e9)
            ][_0x28b6ae(0x141)](_0x500e95) && !_0x555239;
            return _0x28b6ae(0x1e2)['concat'](_0x33a138, _0x28b6ae(0x36f))['concat'](_0x33a138, 'px\x2043px\x22><g\x20transform=\x22translate(')[_0x28b6ae(0x256)](_0x33a138, '\x2043)\x20scale(')[_0x28b6ae(0x256)](_0x16a993, _0x28b6ae(0x1f5))[_0x28b6ae(0x256)](_0x156ca9 ? 'farm-wind' : '', _0x28b6ae(0x2ed))['concat'](_0xa53fda * 0.25, 's\x22><g\x20class=\x22')[_0x28b6ae(0x256)](_0x47d43f, '\x22\x20style=\x22animation-delay:-')[_0x28b6ae(0x256)](_0xa53fda * 0.6, _0x28b6ae(0x3e3))['concat'](_0x5867d4(_0x3af587, _0x500e95), '</g></g></g></g>');
        })[_0x50d679(0x427)]('');
        const _0x213f90 = [
            0x4,
            0x18,
            0x2d,
            0x42,
            0x58,
            0x6e,
            0x83,
            0x96
        ][_0x50d679(0x465)](_0x45b519 => _0x50d679(0x2c6)[_0x50d679(0x256)](_0x45b519, _0x50d679(0x203)))[_0x50d679(0x427)]('');
        let _0x22b378 = '';
        if ([
                _0x50d679(0x432),
                _0x50d679(0x3c4),
                _0x50d679(0x438),
                _0x50d679(0x2e9)
            ][_0x50d679(0x141)](_0x1487e8)) {
            _0x22b378 = [
                0x20,
                0x58,
                0x82
            ][_0x50d679(0x465)]((_0x210122, _0x26524a) => _0x50d679(0x276)['concat'](_0x26524a * 1.1, 's\x22\x20cx=\x22')[_0x50d679(0x256)](_0x210122, _0x50d679(0x10b)))[_0x50d679(0x427)]('');
        }
        if (_0x1487e8 === _0x50d679(0x409) || _0x1487e8 === _0x50d679(0x249)) {
            _0x22b378 += [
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
            ][_0x50d679(0x465)]((_0x50faee, _0x5d9ed7) => _0x50d679(0x2ff)[_0x50d679(0x256)](_0x5d9ed7 * 0.4, _0x50d679(0x331))[_0x50d679(0x256)](_0x50faee[0x0], '\x20')['concat'](_0x50faee[0x1] - 0x3, _0x50d679(0x1e5)))['join']('');
        }
        if (_0x3fda6b && !_0x2285a1) {
            _0x22b378 += [
                [
                    0x0,
                    0x9
                ],
                [
                    -0x9,
                    0xd
                ]
            ]['map']((_0x4208e6, _0x3edb22) => '<g\x20class=\x22farm-bird\x22\x20style=\x22animation-delay:'[_0x50d679(0x256)](_0x3edb22 * 0.3, 's\x22><path\x20class=\x22farm-flap\x22\x20d=\x22M')[_0x50d679(0x256)](_0x4208e6[0x0] - 0x4, '\x20')[_0x50d679(0x256)](_0x4208e6[0x1] - 0x2, _0x50d679(0x25c)))[_0x50d679(0x427)]('');
        }
        const _0x10ccd7 = _0x3665ff || '';
        const _0x23a740 = !_0x3fda6b ? '' : _0x10ccd7[_0x50d679(0x141)](_0x50d679(0x14a)) || _0x10ccd7[_0x50d679(0x141)](_0x50d679(0x467)) ? _0x50d679(0x48b) : _0x10ccd7[_0x50d679(0x141)](_0x50d679(0x1f3)) ? _0x50d679(0x199) : '';
        return '<svg\x20viewBox=\x220\x200\x20154\x2046\x22\x20width=\x22100%\x22\x20style=\x22display:block\x22>'['concat'](_0x22332b(), '<rect\x20width=\x22154\x22\x20height=\x2246\x22\x20fill=\x22')[_0x50d679(0x256)](_0x50e415, _0x50d679(0x231))[_0x50d679(0x256)](_0x3f09ba, _0x50d679(0x174))[_0x50d679(0x256)](_0x901a6c)['concat'](_0x213f90)[_0x50d679(0x256)](_0x22b378, _0x50d679(0x225))[_0x50d679(0x256)](_0x23a740, '\x22>')[_0x50d679(0x256)](_0x555239 ? _0x590380(_0x3af587, _0x1487e8) : _0x2672a4(_0x3665ff, _0x4e39c8), _0x50d679(0x350));
    }
    const _0x47e63e = {
        'seed': _0xd1e6d3(0x2a2),
        'crack': _0xd1e6d3(0x2a7),
        'sprout': _0xd1e6d3(0x215),
        'seedling': _0xd1e6d3(0x46f),
        'young': _0xd1e6d3(0x132),
        'tall': _0xd1e6d3(0x125),
        'budbig': _0xd1e6d3(0x112),
        'grow': 'Đang\x20lớn',
        'bud': 'Ra\x20nụ',
        'bloom': 'Đang\x20nở',
        'ripe': _0xd1e6d3(0x3c6),
        'wilt': 'Trễ\x20target,\x20rũ\x20lá',
        'wither': _0xd1e6d3(0x131),
        'dead': 'Quá\x20deadline,\x20khô',
        'gone': _0xd1e6d3(0x381),
        'harvest': _0xd1e6d3(0x31b),
        'harvestLate': _0xd1e6d3(0x2af)
    };
    const _0x1399e8 = [
        0xe,
        0x28,
        0x42,
        0x5c
    ];
    let _0x1a9798 = null, _0xa2e134 = {
            'issue': '',
            'crop': 'sunflower',
            'stage': null,
            'nextBug': 0x0,
            'busy': 0x0
        };
    function _0x352d64(_0x4a1c62) {
        const _0x47fa3c = _0xd1e6d3;
        const _0x14d67d = new Date()[_0x47fa3c(0x476)]();
        let _0xd2e07b = {
            'date': _0x14d67d,
            'water': 0x0,
            'bug': 0x0
        };
        try {
            const _0x332886 = JSON[_0x47fa3c(0x3ec)](localStorage[_0x47fa3c(0x286)](_0x47fa3c(0x3ff)));
            if (_0x332886 && _0x332886[_0x47fa3c(0x2d0)] === _0x14d67d)
                _0xd2e07b = _0x332886;
        } catch (_0x427f21) {
        }
        if (_0x4a1c62) {
            _0xd2e07b[_0x4a1c62]++;
            try {
                localStorage['setItem'](_0x47fa3c(0x3ff), JSON[_0x47fa3c(0x273)](_0xd2e07b));
            } catch (_0x2dbc26) {
            }
        }
        return _0xd2e07b;
    }
    function _0x38ebae(_0x3e713e, _0x48ba5d) {
        const _0x4abc19 = _0xd1e6d3;
        if (!_0x1a9798)
            return null;
        const _0x13c0fb = document[_0x4abc19(0x3cb)]('http://www.w3.org/2000/svg', 'g');
        _0x13c0fb['innerHTML'] = _0x3e713e;
        _0x1a9798[_0x4abc19(0x169)](_0x4abc19(0x1bb))[_0x4abc19(0x19d)](_0x13c0fb);
        if (_0x48ba5d)
            setTimeout(() => _0x13c0fb['remove'](), _0x48ba5d);
        return _0x13c0fb;
    }
    const _0x52478f = (_0x93acef, _0x410147, _0xeb9a4e) => '<path\x20class=\x22farm-fx\x20fx-rise\x22\x20style=\x22animation-delay:'['concat'](_0xeb9a4e, _0xd1e6d3(0x331))[_0xd1e6d3(0x256)](_0x93acef, '\x20')[_0xd1e6d3(0x256)](_0x410147, _0xd1e6d3(0x35e));
    const _0x535aff = (_0x43e4b8, _0x51c251, _0x27e21b) => _0xd1e6d3(0x245)[_0xd1e6d3(0x256)](_0x43e4b8, _0xd1e6d3(0x358))[_0xd1e6d3(0x256)](_0x51c251, _0xd1e6d3(0x25d))[_0xd1e6d3(0x256)](_0x27e21b, _0xd1e6d3(0x4d5));
    function _0x415bf2(_0x312797) {
        const _0xe6ae4 = _0xd1e6d3;
        if (Date[_0xe6ae4(0x340)]() < _0xa2e134[_0xe6ae4(0x2e4)])
            return;
        _0xa2e134[_0xe6ae4(0x2e4)] = Date['now']() + 0xc80;
        let _0x3d5552 = '';
        for (let _0x5b3162 = 0x0; _0x5b3162 < 0xe; _0x5b3162++)
            _0x3d5552 += _0xe6ae4(0x3a4)[_0xe6ae4(0x256)](_0x5b3162 % 0x7 * 0.12, _0xe6ae4(0x448))['concat'](-0xe + _0x5b3162 * 2.2, '\x22\x20cy=\x2213\x22\x20rx=\x220.7\x22\x20ry=\x221.8\x22\x20fill=\x22#3b9dff\x22/>');
        _0x38ebae(_0xe6ae4(0x2e3)[_0xe6ae4(0x256)](_0x3d5552, _0xe6ae4(0x4d2)), 0xbb8);
        setTimeout(() => {
            const _0x248b2c = _0xe6ae4;
            _0x312797['querySelectorAll'](_0x248b2c(0x1b8))[_0x248b2c(0x356)](_0x4bc98d => _0x1aacb3(_0x4bc98d, _0x248b2c(0x1c1)));
            _0x38ebae(_0x1399e8[_0x248b2c(0x465)]((_0x1c4511, _0x4432ea) => _0x52478f(_0x1c4511, 0x14, _0x4432ea * 0.15))[_0x248b2c(0x427)]('') + _0x535aff(0x4d, 0xe, _0x248b2c(0x477)[_0x248b2c(0x256)](_0x352d64(_0x248b2c(0x21d))[_0x248b2c(0x21d)])), 0x7d0);
        }, 0x7d0);
    }
    function _0x1aacb3(_0x301600, _0x52be6e) {
        const _0x1a3fa3 = _0xd1e6d3;
        _0x301600['classList'][_0x1a3fa3(0x4b1)](_0x52be6e);
        _0x301600[_0x1a3fa3(0x4b6)]();
        _0x301600[_0x1a3fa3(0x17f)]['add'](_0x52be6e);
        setTimeout(() => _0x301600[_0x1a3fa3(0x17f)][_0x1a3fa3(0x4b1)](_0x52be6e), 0x384);
    }
    function _0x1fa744(_0x508315) {
        const _0x5a6814 = _0xd1e6d3;
        _0x1aacb3(_0x508315, _0x5a6814(0x116));
        const _0x731457 = Number(_0x508315[_0x5a6814(0x2b5)]['x']);
        const _0x3127ba = [
            _0x5a6814(0x432),
            _0x5a6814(0x3c4),
            _0x5a6814(0x438),
            'gone'
        ][_0x5a6814(0x141)](_0xa2e134[_0x5a6814(0x18c)]);
        const _0x3e7c9c = _0x3127ba ? _0x5a6814(0x498) : {
            'apple': _0x5a6814(0x461),
            'tomato': _0x5a6814(0x461),
            'strawberry': '#e03b30',
            'corn': _0x5a6814(0x3d4),
            'rice': _0x5a6814(0x319),
            'sunflower': _0x5a6814(0x45b),
            'banana': '#ffd21f',
            'coffee': _0x5a6814(0x162),
            'sakura': '#ffb7d0'
        }[_0xa2e134[_0x5a6814(0x2a6)]] || _0x5a6814(0x47c);
        const _0x2a0b86 = !_0x3127ba && [
            _0x5a6814(0x47f),
            'tomato',
            _0x5a6814(0x1d8),
            _0x5a6814(0x130)
        ][_0x5a6814(0x141)](_0xa2e134[_0x5a6814(0x2a6)]);
        _0x38ebae([
            -0x9,
            -0x2,
            0x5,
            0xa
        ][_0x5a6814(0x465)]((_0x55195b, _0x1a52bc) => _0x5a6814(0x2e7)[_0x5a6814(0x256)](_0x1a52bc * 0.08, _0x5a6814(0x448))[_0x5a6814(0x256)](_0x731457 + _0x55195b, _0x5a6814(0x323))['concat'](0x12 + _0x1a52bc % 0x2 * 0x6, _0x5a6814(0x2ee))[_0x5a6814(0x256)](_0x2a0b86 ? 2.4 : 1.4, _0x5a6814(0x413))[_0x5a6814(0x256)](_0x2a0b86 ? 2.4 : 2.6, _0x5a6814(0x420))[_0x5a6814(0x256)](_0x3e7c9c, '\x22/>'))['join'](''), 0x578);
    }
    function _0x46600d() {
        const _0x592c0a = _0xd1e6d3;
        const _0x4b8f8d = _0x1399e8[Math[_0x592c0a(0x297)](Math[_0x592c0a(0x490)]() * _0x1399e8['length'])];
        const _0x549f1c = _0x38ebae(_0x592c0a(0x2da)[_0x592c0a(0x256)](_0x4b8f8d, _0x592c0a(0x27e))[_0x592c0a(0x256)]([
            -0x4,
            -1.5,
            0x1,
            3.5
        ]['map']((_0x19287b, _0x71022e) => _0x592c0a(0x3f9)[_0x592c0a(0x256)](_0x19287b, _0x592c0a(0x323))['concat'](_0x71022e % 0x2 ? -0.8 : 0x0, _0x592c0a(0x4a0)))[_0x592c0a(0x427)](''), _0x592c0a(0x33d)), 0x0);
        if (!_0x549f1c)
            return;
        _0x549f1c[_0x592c0a(0x17f)][_0x592c0a(0x2b2)](_0x592c0a(0x42f));
        _0x549f1c[_0x592c0a(0x3f0)](_0x592c0a(0x3e9), _0x3a9d87 => {
            const _0x20f1d2 = _0x592c0a;
            _0x3a9d87[_0x20f1d2(0x435)]();
            _0x549f1c['remove']();
            _0x38ebae(_0x535aff(_0x4b8f8d, 0x1c, _0x20f1d2(0x120)[_0x20f1d2(0x256)](_0x352d64('bug')['bug'], ')')), 0x640);
        });
    }
    const _0x116432 = {
        'dog': '🐶\x20Chó\x20(Mặc\x20định)',
        'cat': _0xd1e6d3(0x234),
        'pig': '🐷\x20Heo',
        'goat': _0xd1e6d3(0x4ce),
        'rabbit': _0xd1e6d3(0x344),
        'mouse': _0xd1e6d3(0x1d4),
        'chicken': _0xd1e6d3(0x1d6),
        'duck': _0xd1e6d3(0x236),
        'bird': '🐦\x20Chim',
        'roach': _0xd1e6d3(0x452),
        'none': _0xd1e6d3(0x31d)
    };
    const _0x1498ba = {
        'dog': _0xd1e6d3(0x1ac),
        'cat': _0xd1e6d3(0x207),
        'pig': _0xd1e6d3(0x2f4),
        'goat': _0xd1e6d3(0x4c2),
        'rabbit': _0xd1e6d3(0x2b4),
        'mouse': 'Chít\x20chít!',
        'chicken': _0xd1e6d3(0x385),
        'duck': _0xd1e6d3(0x2b7),
        'bird': _0xd1e6d3(0x134),
        'roach': _0xd1e6d3(0x2bc)
    };
    function _0x32e1ad(_0x6bf89c) {
        const _0x3b89d8 = _0xd1e6d3;
        const [_0x3bbd94, _0x1ca72e] = {
            'dog': [
                _0x3b89d8(0x458),
                '#8a5426'
            ],
            'cat': [
                _0x3b89d8(0x2b6),
                '#5f5f6b'
            ],
            'pig': [
                _0x3b89d8(0x464),
                '#d9728a'
            ],
            'goat': [
                '#e8e2d4',
                _0x3b89d8(0x3cd)
            ],
            'rabbit': [
                _0x3b89d8(0x30a),
                _0x3b89d8(0x479)
            ],
            'mouse': [
                _0x3b89d8(0x1cd),
                _0x3b89d8(0x251)
            ],
            'chicken': [
                '#fff4e0',
                _0x3b89d8(0x320)
            ],
            'duck': [
                _0x3b89d8(0x1e0),
                _0x3b89d8(0x229)
            ],
            'bird': [
                _0x3b89d8(0x22e),
                _0x3b89d8(0x21e)
            ],
            'roach': [
                _0x3b89d8(0x1db),
                '#3f1f0a'
            ]
        }[_0x6bf89c] || [
            _0x3b89d8(0x458),
            _0x3b89d8(0x46e)
        ];
        const _0x135f8d = (_0x4a331e, _0x32f645, _0xe6d7bf = _0x1ca72e) => 'stroke=\x22'[_0x3b89d8(0x256)](_0xe6d7bf, _0x3b89d8(0x1ec))['concat'](_0x32f645, '\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22\x20d=\x22')[_0x3b89d8(0x256)](_0x4a331e, '\x22');
        const _0x27bb2c = (_0x5ebfc2, _0x5e9f29) => _0x5ebfc2[_0x3b89d8(0x465)]((_0x3fe3b3, _0x17fd57) => _0x3b89d8(0x138)[_0x3b89d8(0x256)](_0x17fd57 % 0x2 * 0.35, _0x3b89d8(0x118))[_0x3b89d8(0x256)](_0x135f8d('M'[_0x3b89d8(0x256)](_0x3fe3b3, '\x20')[_0x3b89d8(0x256)](_0x5e9f29, 'V0'), 1.8), '/>'))[_0x3b89d8(0x427)]('');
        const _0x5db220 = (_0x308ce5, _0x4977bf, _0x5a756d) => _0x5a756d ? _0x3b89d8(0x367)[_0x3b89d8(0x256)](_0x135f8d('M'[_0x3b89d8(0x256)](_0x308ce5 - 1.5, '\x20')[_0x3b89d8(0x256)](_0x4977bf, 'q1.5\x201.2\x203\x200'), 0.8, _0x3b89d8(0x2a5)), '/>') : '<circle\x20cx=\x22'[_0x3b89d8(0x256)](_0x308ce5, _0x3b89d8(0x323))[_0x3b89d8(0x256)](_0x4977bf, _0x3b89d8(0x415));
        const _0x401076 = _0x3b89d8(0x373);
        const _0x50336e = (_0x408779, _0x4e16f7, _0x13ebc6) => _0x3b89d8(0x205)['concat'](_0x408779, '</g><g\x20class=\x22pose-sit\x22>')[_0x3b89d8(0x256)](_0x4e16f7, _0x3b89d8(0x221))[_0x3b89d8(0x256)](_0x13ebc6, _0x3b89d8(0x4d2))[_0x3b89d8(0x256)](_0x401076);
        if (_0x6bf89c === _0x3b89d8(0x3d7)) {
            const _0x54df97 = _0x454da8 => _0x3b89d8(0x272)[_0x3b89d8(0x256)](_0x3bbd94, _0x3b89d8(0x345))['concat'](_0x135f8d('M-7-4H4', 0.7), _0x3b89d8(0x25e))['concat'](_0x1ca72e, _0x3b89d8(0x231))['concat'](_0x454da8 ? '' : _0x3b89d8(0x2d3), _0x3b89d8(0x1d0))['concat'](_0x135f8d('M9-6q4-7\x209-6M8-7q1-7\x205-9', 0.8), '/>');
            const _0x509cfb = [
                -0x5,
                -0x1,
                0x3
            ]['map']((_0x3d8d21, _0xd5de7f) => _0x3b89d8(0x138)[_0x3b89d8(0x256)](_0xd5de7f * 0.2, 's\x22\x20')[_0x3b89d8(0x256)](_0x135f8d('M'[_0x3b89d8(0x256)](_0x3d8d21, _0x3b89d8(0x3fb))['concat'](_0x3d8d21 + 0x2, _0x3b89d8(0x1d1)), 0x1), '/>'))['join']('') + _0x54df97();
            const _0x394423 = '<path\x20'[_0x3b89d8(0x256)](_0x135f8d('M-5-2l-3\x202M-1-2l-1\x202M3-2l2\x202', 0x1), '/>');
            return _0x50336e(_0x509cfb, _0x394423 + _0x54df97(), _0x54df97(!![]));
        }
        if ([
                'chicken',
                'duck',
                _0x3b89d8(0x1fa)
            ]['includes'](_0x6bf89c)) {
            const _0x39aa9c = (_0x2efbfa, _0x57ed6d, _0x24f55a) => _0x3b89d8(0x3ad)[_0x3b89d8(0x256)](_0x2efbfa, '\x20')[_0x3b89d8(0x256)](_0x57ed6d, _0x3b89d8(0x37a))[_0x3b89d8(0x256)](_0x3bbd94, '\x22/>') + (_0x6bf89c === _0x3b89d8(0x3f1) ? '<path\x20d=\x22M-2-3q1-4\x202-1q2-3\x202\x201Z\x22\x20fill=\x22#e03b30\x22/><circle\x20cx=\x223\x22\x20cy=\x223\x22\x20r=\x221.2\x22\x20fill=\x22#e03b30\x22/>' : '') + (_0x6bf89c === _0x3b89d8(0x34f) ? '<path\x20d=\x22M3-0.5h5q0\x202.5-5\x202.5Z\x22\x20fill=\x22#e8890c\x22/>' : _0x3b89d8(0x488)) + _0x5db220(0x1, -0x1, _0x24f55a) + _0x3b89d8(0x4d2);
            const _0x1df969 = _0x85ffc0 => _0x3b89d8(0x219)[_0x3b89d8(0x256)](_0x85ffc0 - 0x1, 'l-5-4\x201\x207Z\x22\x20fill=\x22')['concat'](_0x1ca72e, '\x22/><ellipse\x20cy=\x22')[_0x3b89d8(0x256)](_0x85ffc0, _0x3b89d8(0x45d))[_0x3b89d8(0x256)](_0x3bbd94, _0x3b89d8(0x24b))[_0x3b89d8(0x256)](_0x85ffc0, _0x3b89d8(0x34b))[_0x3b89d8(0x256)](_0x1ca72e, _0x3b89d8(0x4cf));
            const _0x1faed0 = _0x6bf89c === _0x3b89d8(0x1fa) ? _0x1df969(-0x12) + _0x39aa9c(0x6, -0x17) + '<path\x20class=\x22pet-wing\x22\x20d=\x22M-1-19Q-7-32\x203-28Q6-24\x203-19Z\x22\x20fill=\x22'['concat'](_0x1ca72e, _0x3b89d8(0x231)) : _0x27bb2c([
                -0x2,
                0x3
            ], -0x4) + _0x1df969(-0x8) + _0x39aa9c(0x6, -0xf);
            return _0x50336e(_0x1faed0, _0x3b89d8(0x367)[_0x3b89d8(0x256)](_0x135f8d(_0x3b89d8(0x3c0), 1.6, _0x3b89d8(0x229)), '/>') + _0x1df969(-0x7) + _0x39aa9c(0x5, -0xe), _0x1df969(-0x5) + _0x39aa9c(0x5, -0x8, !![]));
        }
        const _0x52facc = _0x6bf89c === 'mouse' || _0x6bf89c === _0x3b89d8(0x400);
        const _0x540958 = (_0x2a690a, _0x2c4b06, _0x11743b) => {
            const _0x2c25b4 = _0x3b89d8;
            const _0x10a5fe = {
                'cat': _0x2c25b4(0x4a2)[_0x2c25b4(0x256)](_0x1ca72e, _0x2c25b4(0x231)),
                'pig': '<path\x20d=\x22M-4-2l0-5\x204\x203ZM0-4l4-3\x200\x205Z\x22\x20fill=\x22'[_0x2c25b4(0x256)](_0x1ca72e, _0x2c25b4(0x231)),
                'goat': _0x2c25b4(0x367)['concat'](_0x135f8d(_0x2c25b4(0x13c), 1.6, _0x2c25b4(0x3a0)), _0x2c25b4(0x26e))[_0x2c25b4(0x256)](_0x1ca72e, _0x2c25b4(0x231)),
                'rabbit': _0x2c25b4(0x376)[_0x2c25b4(0x256)](_0x3bbd94, '\x22\x20stroke=\x22')[_0x2c25b4(0x256)](_0x1ca72e, _0x2c25b4(0x167))[_0x2c25b4(0x256)](_0x3bbd94, '\x22\x20stroke=\x22')[_0x2c25b4(0x256)](_0x1ca72e, _0x2c25b4(0x49b)),
                'mouse': _0x2c25b4(0x3b2)[_0x2c25b4(0x256)](_0x3bbd94, _0x2c25b4(0x49e))['concat'](_0x1ca72e, '\x22\x20stroke-width=\x220.8\x22/>')
            }[_0x6bf89c] || _0x2c25b4(0x1fb)[_0x2c25b4(0x256)](_0x1ca72e, '\x22\x20transform=\x22rotate(20\x20-2.5\x200)\x22/>');
            const _0x23f9bf = _0x6bf89c === _0x2c25b4(0x1b3) ? _0x2c25b4(0x3c5) : _0x6bf89c === _0x2c25b4(0x2cd) ? _0x2c25b4(0x1f0)[_0x2c25b4(0x256)](_0x1ca72e, '\x22/><path\x20')['concat'](_0x135f8d(_0x2c25b4(0x40e), 1.4), '/>') : _0x2c25b4(0x3eb)[_0x2c25b4(0x256)](_0x6bf89c === 'dog' ? 0x2 : 1.1, _0x2c25b4(0x47a))[_0x2c25b4(0x256)](_0x6bf89c === _0x2c25b4(0x4bd) ? _0x2c25b4(0x3c8) : _0x2c25b4(0x13b), '\x22/>');
            return _0x2c25b4(0x3ad)[_0x2c25b4(0x256)](_0x2a690a, '\x20')[_0x2c25b4(0x256)](_0x2c4b06, _0x2c25b4(0x111))[_0x2c25b4(0x256)](_0x10a5fe, '<circle\x20r=\x224.5\x22\x20fill=\x22')['concat'](_0x3bbd94, _0x2c25b4(0x49e))[_0x2c25b4(0x256)](_0x1ca72e, _0x2c25b4(0x233))[_0x2c25b4(0x256)](_0x5db220(1.5, -0x1, _0x11743b))[_0x2c25b4(0x256)](_0x23f9bf, _0x2c25b4(0x4d2));
        };
        const _0x3cb3f3 = (_0x14985f, _0xba0c5) => _0x6bf89c === 'rabbit' ? _0x3b89d8(0x3f9)[_0x3b89d8(0x256)](_0x14985f, _0x3b89d8(0x323))[_0x3b89d8(0x256)](_0xba0c5, _0x3b89d8(0x1e4))[_0x3b89d8(0x256)](_0x1ca72e, _0x3b89d8(0x4c1)) : _0x3b89d8(0x1d0)['concat'](_0x135f8d('M'[_0x3b89d8(0x256)](_0x14985f, '\x20')[_0x3b89d8(0x256)](_0xba0c5) + ({
            'pig': _0x3b89d8(0x4a5),
            'goat': _0x3b89d8(0x1d9),
            'mouse': 'q-9\x204-13-3',
            'cat': _0x3b89d8(0x3fd)
        }[_0x6bf89c] || _0x3b89d8(0x4a4)), _0x6bf89c === _0x3b89d8(0x222) ? 0x1 : 0x2), '/>');
        const _0x326d38 = _0x6bf89c === _0x3b89d8(0x1b3) ? 0x9 : 0x8, _0x527670 = _0x6bf89c === _0x3b89d8(0x1b3) ? 0x6 : 4.5;
        const _0x3589aa = (_0x2f8a57, _0x2e3818 = '') => _0x3b89d8(0x35f)[_0x3b89d8(0x256)](_0x2f8a57, _0x3b89d8(0x2ee))['concat'](_0x326d38, '\x22\x20ry=\x22')[_0x3b89d8(0x256)](_0x527670, _0x3b89d8(0x420))[_0x3b89d8(0x256)](_0x3bbd94, _0x3b89d8(0x49e))['concat'](_0x1ca72e, _0x3b89d8(0x230))[_0x3b89d8(0x256)](_0x2e3818, '/>');
        const _0x110a87 = _0x50336e(_0x27bb2c([
            -0x5,
            -0x2,
            0x3,
            0x6
        ], -0x4) + _0x3cb3f3(-_0x326d38 + 0x1, -0x7) + _0x3589aa(-0x6) + _0x540958(0x8, -0xb), _0x3cb3f3(-0x5, -0x2) + _0x3b89d8(0x362)[_0x3b89d8(0x256)](_0x3bbd94, '\x22\x20stroke=\x22')[_0x3b89d8(0x256)](_0x1ca72e, _0x3b89d8(0x3ab))[_0x3b89d8(0x256)](_0x1ca72e, _0x3b89d8(0x345))[_0x3b89d8(0x256)](_0x135f8d(_0x3b89d8(0x117), 1.8), '/>') + _0x540958(0x5, -0xd), _0x3cb3f3(-_0x326d38 + 0x1, -0x2) + _0x3589aa(-3.8) + _0x540958(0x8, -3.5, !![]));
        return _0x52facc ? _0x110a87['replace'](_0x3b89d8(0x205), _0x3b89d8(0x27d)) : _0x110a87;
    }
    function _0x411de4(_0x1187a3) {
        const _0x49d5d5 = _0xd1e6d3;
        if (_0x1187a3 !== _0x1a9798)
            return;
        const _0x983f60 = _0x1187a3[_0x49d5d5(0x169)](_0x49d5d5(0x20d));
        if (!_0x983f60)
            return;
        const _0xe3e285 = _0x33b58c => {
            _0x1187a3['petTimer'] = setTimeout(() => _0x411de4(_0x1187a3), _0x33b58c);
        };
        const _0x318271 = _0x1187a3[_0x49d5d5(0x169)](_0x49d5d5(0x454));
        _0x318271[_0x49d5d5(0x4d6)][_0x49d5d5(0x172)] = 'none';
        if (_0x1b5202[_0x49d5d5(0x202)] === _0x49d5d5(0x25f)) {
            _0x1187a3[_0x49d5d5(0x2b5)][_0x49d5d5(0x160)] = _0x49d5d5(0x3f6);
            return;
        }
        if (_0x1187a3[_0x49d5d5(0x2b5)]['pose'] !== 'walk') {
            let _0x31896d = _0x1187a3[_0x49d5d5(0x3b9)];
            while (Math[_0x49d5d5(0x10a)](_0x31896d - _0x1187a3[_0x49d5d5(0x3b9)]) < 0x14)
                _0x31896d = 0xc + Math[_0x49d5d5(0x490)]() * 0x7e;
            const _0x2f6331 = Math[_0x49d5d5(0x10a)](_0x31896d - _0x1187a3['petX']) / 0x8;
            _0x1187a3[_0x49d5d5(0x169)](_0x49d5d5(0x218))[_0x49d5d5(0x4d6)]['transform'] = _0x49d5d5(0x31c)[_0x49d5d5(0x256)](_0x31896d > _0x1187a3[_0x49d5d5(0x3b9)] ? 0x1 : -0x1, ')');
            _0x1187a3[_0x49d5d5(0x2b5)][_0x49d5d5(0x160)] = _0x49d5d5(0x466);
            _0x983f60[_0x49d5d5(0x4d6)][_0x49d5d5(0x3be)] = 'transform\x20'[_0x49d5d5(0x256)](_0x2f6331, _0x49d5d5(0x406));
            _0x983f60[_0x49d5d5(0x4d6)][_0x49d5d5(0x30e)] = _0x49d5d5(0x209)['concat'](_0x31896d, _0x49d5d5(0x28f));
            _0x1187a3[_0x49d5d5(0x3b9)] = _0x31896d;
            _0xe3e285(_0x2f6331 * 0x3e8);
        } else {
            const [_0xa9699a, _0xb2917c] = [
                [
                    _0x49d5d5(0x3f6),
                    0x1b58
                ],
                [
                    _0x49d5d5(0x152),
                    0x2710
                ],
                [
                    'sleep',
                    0x4e20
                ]
            ][Math[_0x49d5d5(0x297)](Math[_0x49d5d5(0x490)]() * 0x3)];
            _0x1187a3[_0x49d5d5(0x2b5)]['pose'] = _0xa9699a;
            if (_0xa9699a === _0x49d5d5(0x289)) {
                _0x318271[_0x49d5d5(0x453)]('x', _0x1187a3[_0x49d5d5(0x3b9)]);
                _0x318271[_0x49d5d5(0x4d6)][_0x49d5d5(0x172)] = '';
            }
            _0xe3e285(_0xb2917c + Math['random']() * 0xfa0);
        }
    }
    function _0x54b289(_0x470acf, _0x2c2e27, _0x452a31, _0x59150d, _0x416685) {
        const _0x2bf1b1 = _0xd1e6d3;
        const _0x2660db = _0x1b5202['fun'] !== _0x2bf1b1(0x25f);
        const _0x1f726f = _0x1b5202[_0x2bf1b1(0x2a8)] || _0x2bf1b1(0x4bd);
        const _0x4a67e6 = _0x470acf[_0x2bf1b1(0x169)](_0x2bf1b1(0x1f8));
        if (!_0x4a67e6)
            return;
        const _0x5ca425 = ''[_0x2bf1b1(0x256)](_0x2660db, '|')['concat'](_0x1f726f, '|')['concat'](_0x1b5202[_0x2bf1b1(0x202)]);
        if (_0x1a9798 && (_0xa2e134[_0x2bf1b1(0x2fe)] !== _0x2c2e27 || _0x1a9798[_0x2bf1b1(0x2b5)][_0x2bf1b1(0x2ad)] !== _0x5ca425)) {
            clearTimeout(_0x1a9798[_0x2bf1b1(0x48a)]);
            _0x1a9798['remove']();
            _0x1a9798 = null;
        }
        if (_0xa2e134[_0x2bf1b1(0x2fe)] !== _0x2c2e27)
            _0xa2e134 = {
                'issue': _0x2c2e27,
                'crop': _0x452a31,
                'stage': _0x59150d,
                'nextBug': _0x416685 + 0x1f40,
                'busy': 0x0
            };
        _0xa2e134[_0x2bf1b1(0x2a6)] = _0x452a31;
        _0xa2e134[_0x2bf1b1(0x18c)] = _0x59150d;
        if (!_0x2660db && _0x1f726f === 'none')
            return;
        if (!_0x1a9798) {
            _0x1a9798 = document[_0x2bf1b1(0x3cb)](_0x2bf1b1(0x4b7), _0x2bf1b1(0x45c));
            _0x1a9798['setAttribute']('viewBox', _0x2bf1b1(0x263));
            _0x1a9798['setAttribute'](_0x2bf1b1(0x1b4), _0x2bf1b1(0x3e0));
            _0x1a9798[_0x2bf1b1(0x2b5)][_0x2bf1b1(0x2ad)] = _0x5ca425;
            _0x1a9798[_0x2bf1b1(0x2d7)] = (_0x1f726f === _0x2bf1b1(0x3d9) ? '' : _0x2bf1b1(0x1ba)[_0x2bf1b1(0x256)](_0x32e1ad(_0x1f726f), _0x2bf1b1(0x121))) + _0x2bf1b1(0x15f) + (_0x2660db ? '<g\x20class=\x22water-btn\x22><circle\x20cx=\x228\x22\x20cy=\x228\x22\x20r=\x226\x22\x20fill=\x22#ffffff\x22\x20opacity=\x220.85\x22/><path\x20d=\x22M8\x204Q12\x209\x2011\x2010.5A3\x203\x200\x200\x201\x205\x2010.5Q4\x209\x208\x204Z\x22\x20fill=\x22#3b9dff\x22/><title>Tưới\x20nước</title></g>' : '');
            const _0x1586bb = _0x1a9798[_0x2bf1b1(0x169)]('.water-btn');
            if (_0x1586bb)
                _0x1586bb[_0x2bf1b1(0x3f0)](_0x2bf1b1(0x3e9), _0x21b3ed => {
                    const _0x5348bb = _0x2bf1b1;
                    _0x21b3ed[_0x5348bb(0x435)]();
                    _0x415bf2(_0x470acf);
                });
            const _0x30212a = _0x1a9798[_0x2bf1b1(0x169)]('.pet-turn');
            if (_0x30212a)
                _0x30212a['addEventListener'](_0x2bf1b1(0x3e9), _0x14367d => {
                    const _0x49e887 = _0x2bf1b1;
                    _0x14367d['stopPropagation']();
                    _0x1aacb3(_0x1a9798[_0x49e887(0x169)](_0x49e887(0x351)), 'pet-jump');
                    if (_0x1a9798[_0x49e887(0x2b5)]['pose'] === _0x49e887(0x289)) {
                        _0x1a9798[_0x49e887(0x2b5)][_0x49e887(0x160)] = 'sit';
                        _0x1a9798[_0x49e887(0x169)]('.pet-zz')[_0x49e887(0x4d6)][_0x49e887(0x172)] = _0x49e887(0x3d9);
                    }
                    const _0x5a97d7 = _0x30212a[_0x49e887(0x4b6)](), _0x527cb5 = _0x1a9798[_0x49e887(0x4b6)]();
                    const _0x4ae086 = (_0x5a97d7[_0x49e887(0x386)] + _0x5a97d7[_0x49e887(0x434)] / 0x2 - _0x527cb5[_0x49e887(0x386)]) / _0x527cb5[_0x49e887(0x434)] * 0x9a;
                    _0x38ebae(_0x535aff(_0x4ae086, 0x1c, _0x1498ba[_0x1f726f] || _0x49e887(0x1ac)) + _0x52478f(_0x4ae086 + 0xa, 0x1e, 0.2), 0x640);
                });
            _0x1a9798['petX'] = 0x78;
            _0x1a9798[_0x2bf1b1(0x2b5)]['pose'] = 'sit';
            const _0x37471d = _0x1a9798;
            _0x37471d[_0x2bf1b1(0x48a)] = setTimeout(() => _0x411de4(_0x37471d), 0xbb8);
        }
        if (_0x1a9798['parentNode'] !== _0x4a67e6) {
            _0x4a67e6[_0x2bf1b1(0x19d)](_0x1a9798);
        }
        if (_0x2660db && _0x416685 >= _0xa2e134[_0x2bf1b1(0x206)] && !_0x1a9798[_0x2bf1b1(0x169)]('.bug-wrap')) {
            _0xa2e134[_0x2bf1b1(0x206)] = _0x416685 + 0xafc8 + Math[_0x2bf1b1(0x490)]() * 0xafc8;
            if (_0x59150d && ![
                    'seed',
                    _0x2bf1b1(0x43d),
                    _0x2bf1b1(0x438),
                    'gone',
                    _0x2bf1b1(0x249)
                ][_0x2bf1b1(0x141)](_0x59150d))
                _0x46600d();
        }
    }
    function _0x3511fe(_0x20a737, _0x1184f2) {
        const _0x2238f1 = _0xd1e6d3;
        if (!_0x5f234e)
            return;
        const _0xdec881 = _0x5f234e['querySelector'](_0x2238f1(0x4c0));
        const _0x23988d = _0x5f234e[_0x2238f1(0x1d2)](_0x2238f1(0x3db));
        if (!_0xdec881 || !_0x23988d)
            return;
        const _0x3c626c = _0x1b5202['view'] === _0x2238f1(0x333);
        _0xdec881[_0x2238f1(0x17f)]['toggle'](_0x2238f1(0x287), _0x3c626c);
        if (!_0x3c626c)
            return;
        const _0x331e67 = _0x1ffd87[_0x1b5202[_0x2238f1(0x2a6)]] ? _0x1b5202['crop'] : 'sunflower';
        const _0x5cd894 = _0x42836d ? _0x42836d[_0x2238f1(0x1a7)]() : null;
        const _0x5db777 = _0x5cb921 ? _0x5cb921[_0x2238f1(0x1a7)]() : null;
        const _0x19aace = _0x4fbd0b();
        const _0x35ccfd = _0x5cd894 && _0x5db777 ? _0x23ca35(_0x1184f2, _0x1fd8e2, _0x5cd894, _0x5db777, _0x19aace, _0x26f58b) : null;
        let _0x1d4c24 = 0x0, _0x14d03b = null, _0x48eaf7 = _0x2238f1(0x270), _0x33fb2d = 'Chờ\x20giờ', _0x3c11e7 = '';
        if (_0x5cd894 && _0x5db777) {
            const _0x334542 = _0x1fd8e2 && _0x1fd8e2 < _0x5cd894 ? _0x1fd8e2 : _0x5cd894 - 0xc * 0x36ee80;
            const _0x25bc3c = _0x2b2b03 => Math[_0x2238f1(0x198)](Math[_0x2238f1(0x24a)](0x0, Math[_0x2238f1(0x4b3)](0x64, (_0x2b2b03 - _0x334542) / (_0x5db777 - _0x334542) * 0x64)));
            _0x1d4c24 = _0x19aace ? 0x64 : _0x25bc3c(_0x1184f2);
            _0x14d03b = _0x25bc3c(_0x5cd894);
            if (!_0x19aace)
                _0x48eaf7 = _0x5db777 - _0x1184f2 <= 0x1b7740 ? _0x2238f1(0x15c) : _0x1184f2 > _0x5cd894 ? '#d9730d' : _0x5cd894 - _0x1184f2 <= 0x36ee80 ? _0x2238f1(0x31e) : _0x2238f1(0x270);
            const _0x83c895 = _0x33131b(_0x42836d), _0x481f12 = _0x33131b(_0x5cb921);
            _0x33fb2d = ''[_0x2238f1(0x256)](_0x83c895['hour'], ':')[_0x2238f1(0x256)](_0x83c895[_0x2238f1(0x43e)]);
            _0x3c11e7 = ''[_0x2238f1(0x256)](_0x481f12[_0x2238f1(0x191)], ':')[_0x2238f1(0x256)](_0x481f12[_0x2238f1(0x43e)]);
        }
        const _0x208f66 = [
            _0x20a737,
            _0x331e67,
            _0x35ccfd,
            _0x33fb2d,
            _0x3c11e7,
            _0x1d4c24,
            _0x48eaf7,
            _0x45abbb,
            _0x1b5202[_0x2238f1(0x202)],
            _0x1b5202[_0x2238f1(0x481)],
            _0x1b5202[_0x2238f1(0x2a8)],
            _0x33131b(new Date(_0x1184f2))[_0x2238f1(0x191)]
        ][_0x2238f1(0x427)]('|');
        if (_0x208f66 === _0x3f256f && _0x23988d[_0x2238f1(0x29f)]) {
            _0x54b289(_0x23988d, _0x20a737, _0x331e67, _0x35ccfd, _0x1184f2);
            return;
        }
        _0x3f256f = _0x208f66;
        _0x23988d[_0x2238f1(0x2b5)][_0x2238f1(0x202)] = _0x1b5202[_0x2238f1(0x202)] || _0x2238f1(0x284);
        _0x23988d[_0x2238f1(0x2d7)] = _0x2238f1(0x47e)[_0x2238f1(0x256)](_0x59c78a(_0x331e67, _0x35ccfd, _0x1d4c24, _0x14d03b, _0x45abbb), _0x2238f1(0x27f))[_0x2238f1(0x256)](_0x35ccfd ? _0x47e63e[_0x35ccfd] : _0x2238f1(0x21b), _0x2238f1(0x113))['concat'](_0x1d4c24, _0x2238f1(0x3e4))[_0x2238f1(0x256)](_0x48eaf7, _0x2238f1(0x2dc))[_0x2238f1(0x256)](_0x14d03b === null ? '' : _0x2238f1(0x264)[_0x2238f1(0x256)](_0x14d03b, _0x2238f1(0x241)), _0x2238f1(0x157))[_0x2238f1(0x256)](_0x14d03b === null ? 0x32 : Math[_0x2238f1(0x24a)](0xa, Math['min'](0x46, _0x14d03b)), _0x2238f1(0x12a))['concat'](_0x33fb2d, _0x2238f1(0x2bb))[_0x2238f1(0x256)](_0x3c11e7, _0x2238f1(0x43a));
        _0x54b289(_0x23988d, _0x20a737, _0x331e67, _0x35ccfd, _0x1184f2);
    }
    async function _0x1d94f0(_0x311cef) {
        const _0x19d3f2 = _0xd1e6d3;
        if (_0x234423)
            return;
        _0x234423 = !![];
        try {
            const _0x38c942 = await fetch(_0x19d3f2(0x2ca)[_0x19d3f2(0x256)](_0x311cef, '?fields=summary,description,created,customfield_15682,customfield_10701,customfield_10602,customfield_11300,customfield_10800,assignee,status,resolutiondate,statuscategorychangedate&_=')[_0x19d3f2(0x256)](Date['now']()), {
                'headers': {
                    'Accept': _0x19d3f2(0x1fc),
                    'Cache-Control': 'no-cache',
                    'Pragma': 'no-cache'
                },
                'cache': _0x19d3f2(0x32b),
                'credentials': _0x19d3f2(0x17c)
            });
            if (!_0x38c942['ok'])
                throw new Error(_0x19d3f2(0x296) + _0x38c942[_0x19d3f2(0x279)]);
            const _0x28d601 = await _0x38c942[_0x19d3f2(0x33a)]();
            const _0x548ecf = location[_0x19d3f2(0x4ac)]['match'](/\/browse\/([^?#]+)/);
            if (!_0x548ecf || _0x548ecf[0x1] !== _0x311cef)
                return;
            if (_0x28d601 && _0x28d601[_0x19d3f2(0x37d)]) {
                const _0x37383b = _0x28d601[_0x19d3f2(0x37d)];
                let _0x3a59dd = null;
                if (_0x37383b[_0x19d3f2(0x237)] && typeof _0x37383b[_0x19d3f2(0x237)] === _0x19d3f2(0x227)) {
                    const _0x567941 = _0x37383b['description'][_0x19d3f2(0x34e)](/Created:\s*(\d{4})-(\d{2})-(\d{2})/i);
                    if (_0x567941)
                        _0x3a59dd = new Date(Date[_0x19d3f2(0x171)](parseInt(_0x567941[0x1]), parseInt(_0x567941[0x2]) - 0x1, parseInt(_0x567941[0x3]), 0xc, 0x0, 0x0));
                }
                if (!_0x3a59dd && _0x37383b[_0x19d3f2(0x3f8)])
                    _0x3a59dd = new Date(_0x37383b[_0x19d3f2(0x3f8)]);
                if (!_0x3a59dd && _0x37383b[_0x19d3f2(0x404)])
                    _0x3a59dd = new Date(_0x37383b[_0x19d3f2(0x404)]);
                _0x52f410 = _0x3a59dd;
                _0x1fd8e2 = _0x37383b['created'] ? new Date(_0x37383b['created'])[_0x19d3f2(0x1a7)]() : null;
                const _0x201007 = _0x37383b['resolutiondate'] || _0x37383b[_0x19d3f2(0x462)];
                _0x26f58b = _0x201007 ? new Date(_0x201007)['getTime']() : null;
                _0x5cb921 = _0x37383b[_0x19d3f2(0x46d)] ? new Date(_0x37383b[_0x19d3f2(0x46d)]) : null;
                _0x42836d = _0x37383b[_0x19d3f2(0x486)] ? new Date(_0x37383b[_0x19d3f2(0x486)]) : null;
                let _0x5b70c0 = _0x37383b[_0x19d3f2(0x16f)] ? typeof _0x37383b['customfield_10602'] === _0x19d3f2(0x227) ? _0x37383b[_0x19d3f2(0x16f)] : _0x37383b[_0x19d3f2(0x16f)][_0x19d3f2(0x10c)] : null;
                _0x5f01e9 = _0x2bca9c(_0x5b70c0);
                _0x49ded6 = _0x2bca9c(_0x307098(_0x37383b[_0x19d3f2(0x405)]));
                const _0x2d90d9 = (_0x37383b[_0x19d3f2(0x405)] || '')[_0x19d3f2(0x23e)]();
                _0x415bfb = _0x2d90d9[_0x19d3f2(0x141)](_0x19d3f2(0x23f)) || _0x2d90d9[_0x19d3f2(0x141)]('urcxo') || _0x2d90d9[_0x19d3f2(0x141)]('xo\x20editing');
                let _0x54791f = _0x37383b[_0x19d3f2(0x14e)] ? _0x37383b[_0x19d3f2(0x14e)]['displayName'] || _0x37383b['customfield_10800'][_0x19d3f2(0x10c)] || _0x37383b[_0x19d3f2(0x14e)] : 'Unassigned';
                _0x26ca2c = _0x2a7987(_0x54791f);
                if (_0x37383b[_0x19d3f2(0x36a)] && _0x37383b[_0x19d3f2(0x36a)][_0x19d3f2(0x311)]) {
                    _0x51c620 = _0x37383b[_0x19d3f2(0x36a)][_0x19d3f2(0x311)];
                    _0x8da9ee = _0x2a7987(_0x51c620);
                } else {
                    _0x51c620 = '';
                    _0x8da9ee = 'Unassigned';
                }
                _0x45abbb = _0x37383b[_0x19d3f2(0x279)] && _0x37383b[_0x19d3f2(0x279)][_0x19d3f2(0x35b)] ? _0x37383b[_0x19d3f2(0x279)][_0x19d3f2(0x35b)][_0x19d3f2(0x294)]()[_0x19d3f2(0x23e)]() : null;
            }
        } catch (_0x515ef8) {
            console['warn'](_0x19d3f2(0x14d), _0x515ef8);
        } finally {
            _0x234423 = ![];
        }
    }
    function _0x4fbd0b() {
        const _0x4e3822 = _0xd1e6d3;
        return _0x45abbb === 'closed' || _0x45abbb === _0x4e3822(0x1da) || _0x45abbb === 'resolved';
    }
    let _0x5f234e = null;
    let _0x4306ee = null;
    function _0xcf2bdc() {
        const _0x18e171 = _0xd1e6d3;
        if (!document[_0x18e171(0x3ae)])
            return;
        const _0x591375 = document[_0x18e171(0x1d2)](_0x18e171(0x35c));
        if (_0x591375) {
            if (_0x591375[_0x18e171(0x36e)]) {
                _0x5f234e = _0x591375[_0x18e171(0x36e)];
                return;
            } else {
                _0x591375[_0x18e171(0x4b1)]();
            }
        }
        const _0x594b10 = document['createElement'](_0x18e171(0x19c));
        _0x594b10['id'] = 'mervyn-shadow-host';
        _0x594b10[_0x18e171(0x4d6)][_0x18e171(0x3a5)] = _0x18e171(0x3b0);
        _0x505b39(_0x594b10);
        document[_0x18e171(0x3ae)][_0x18e171(0x19d)](_0x594b10);
        _0x5f234e = _0x594b10['attachShadow']({ 'mode': _0x18e171(0x244) });
        const _0x2e536b = document['createElement'](_0x18e171(0x4d6));
        _0x2e536b[_0x18e171(0x32e)] = _0x18e171(0x325);
        _0x5f234e[_0x18e171(0x19d)](_0x2e536b);
        const _0x223e86 = document[_0x18e171(0x313)](_0x18e171(0x19c));
        _0x223e86[_0x18e171(0x2ea)] = 'dashboard-panel';
        _0x223e86['id'] = _0x18e171(0x374);
        const _0x20a8c3 = document[_0x18e171(0x313)](_0x18e171(0x19c));
        _0x20a8c3[_0x18e171(0x2ea)] = 'db-header';
        const _0xc9b737 = document[_0x18e171(0x313)](_0x18e171(0x4c8));
        _0xc9b737[_0x18e171(0x2ea)] = _0x18e171(0x3e8);
        _0xc9b737[_0x18e171(0x372)] = '⚙️';
        _0xc9b737[_0x18e171(0x3b8)] = 'Display\x20Settings';
        _0xc9b737[_0x18e171(0x3f0)](_0x18e171(0x3e9), _0x4d991c => {
            const _0x2e34e5 = _0x18e171;
            _0x4d991c[_0x2e34e5(0x435)]();
            const _0x5689a2 = _0x5f234e[_0x2e34e5(0x1d2)](_0x2e34e5(0x163));
            const _0x28c249 = _0x5f234e[_0x2e34e5(0x1d2)](_0x2e34e5(0x4b9));
            if (_0x28c249)
                _0x28c249[_0x2e34e5(0x4d6)][_0x2e34e5(0x172)] = _0x2e34e5(0x3d9);
            const _0x308bd8 = _0x5f234e[_0x2e34e5(0x1d2)](_0x2e34e5(0x30d));
            if (_0x308bd8)
                _0x308bd8[_0x2e34e5(0x4d6)][_0x2e34e5(0x172)] = _0x2e34e5(0x3d9);
            if (_0x5689a2) {
                _0x5689a2['style'][_0x2e34e5(0x172)] = _0x5689a2[_0x2e34e5(0x4d6)][_0x2e34e5(0x172)] === 'block' ? _0x2e34e5(0x3d9) : _0x2e34e5(0x200);
                _0x5f234e['getElementById']('opt-pos')[_0x2e34e5(0x10c)] = _0x1b5202[_0x2e34e5(0x399)];
                _0x5f234e[_0x2e34e5(0x1d2)](_0x2e34e5(0x275))[_0x2e34e5(0x10c)] = _0x1b5202[_0x2e34e5(0x210)][_0x2e34e5(0x36d)]();
                _0x5f234e[_0x2e34e5(0x1d2)](_0x2e34e5(0x418))['value'] = _0x1b5202['theme'] || _0x2e34e5(0x3a2);
                _0x5f234e[_0x2e34e5(0x1d2)](_0x2e34e5(0x316))[_0x2e34e5(0x1ca)] = !!_0x1b5202[_0x2e34e5(0x1a4)];
            }
        });
        const _0x136d98 = document[_0x18e171(0x313)](_0x18e171(0x417));
        _0x136d98[_0x18e171(0x372)] = _0x18e171(0x40c);
        const _0x4692e6 = document[_0x18e171(0x313)](_0x18e171(0x4c8));
        _0x4692e6[_0x18e171(0x2ea)] = _0x18e171(0x3e8);
        _0x4692e6['id'] = _0x18e171(0x15e);
        _0x4692e6[_0x18e171(0x3b8)] = _0x18e171(0x489);
        _0x4692e6[_0x18e171(0x2d7)] = _0x18e171(0x3d0);
        _0x4692e6['addEventListener'](_0x18e171(0x3e9), _0x331a95 => {
            const _0x2437e8 = _0x18e171;
            _0x331a95[_0x2437e8(0x435)]();
            const _0x5cd464 = _0x5f234e[_0x2437e8(0x1d2)](_0x2437e8(0x163));
            if (_0x5cd464)
                _0x5cd464['style']['display'] = _0x2437e8(0x3d9);
            const _0x5da58b = _0x5f234e[_0x2437e8(0x1d2)](_0x2437e8(0x30d));
            if (_0x5da58b)
                _0x5da58b[_0x2437e8(0x4d6)][_0x2437e8(0x172)] = _0x5da58b[_0x2437e8(0x4d6)][_0x2437e8(0x172)] === _0x2437e8(0x200) ? _0x2437e8(0x3d9) : _0x2437e8(0x200);
        });
        _0x20a8c3[_0x18e171(0x19d)](_0xc9b737);
        _0x20a8c3['appendChild'](_0x136d98);
        _0x20a8c3[_0x18e171(0x19d)](_0x4692e6);
        const _0x20f943 = document[_0x18e171(0x313)](_0x18e171(0x19c));
        _0x20f943['className'] = _0x18e171(0x436);
        _0x20f943['id'] = _0x18e171(0x30d);
        _0x20f943[_0x18e171(0x2d7)] = _0x18e171(0x383);
        _0x20f943[_0x18e171(0x3f0)](_0x18e171(0x3e9), _0x212bf4 => _0x212bf4[_0x18e171(0x435)]());
        _0x20f943[_0x18e171(0x2ce)]('.filter-check')['forEach'](_0x55c757 => {
            const _0x5c76cb = _0x18e171;
            _0x55c757[_0x5c76cb(0x3f0)]('change', () => {
                const _0x53cba2 = _0x5c76cb;
                _0x3f52d6[_0x55c757[_0x53cba2(0x2b5)][_0x53cba2(0x393)]] = _0x55c757[_0x53cba2(0x1ca)];
                _0x103839();
                _0x1a9e35(Date[_0x53cba2(0x340)]());
            });
        });
        _0x20f943[_0x18e171(0x169)](_0x18e171(0x26c))['addEventListener'](_0x18e171(0x3e9), _0x16c856 => {
            const _0x33f4c1 = _0x18e171;
            _0x16c856[_0x33f4c1(0x435)]();
            Object[_0x33f4c1(0x1af)](_0x3f52d6)[_0x33f4c1(0x356)](_0x2da37f => _0x3f52d6[_0x2da37f] = !![]);
            _0x20f943[_0x33f4c1(0x2ce)](_0x33f4c1(0x2eb))[_0x33f4c1(0x356)](_0x5941bb => {
                const _0x3c4e93 = _0x33f4c1;
                _0x5941bb[_0x3c4e93(0x1ca)] = !![];
            });
            _0x103839();
            _0x1a9e35(Date[_0x33f4c1(0x340)]());
        });
        _0x20f943[_0x18e171(0x169)](_0x18e171(0x40a))[_0x18e171(0x3f0)](_0x18e171(0x3e9), _0x421112 => {
            const _0x5be19d = _0x18e171;
            _0x421112[_0x5be19d(0x435)]();
            Object[_0x5be19d(0x1af)](_0x3f52d6)[_0x5be19d(0x356)](_0x5ef8e7 => _0x3f52d6[_0x5ef8e7] = ![]);
            _0x20f943[_0x5be19d(0x2ce)](_0x5be19d(0x2eb))[_0x5be19d(0x356)](_0x47e295 => {
                const _0x224c88 = _0x5be19d;
                _0x47e295[_0x224c88(0x1ca)] = ![];
            });
            _0x103839();
            _0x1a9e35(Date['now']());
        });
        _0x20a8c3['appendChild'](_0x20f943);
        const _0x276ed3 = document[_0x18e171(0x313)](_0x18e171(0x19c));
        _0x276ed3[_0x18e171(0x2ea)] = _0x18e171(0x310);
        _0x276ed3['id'] = _0x18e171(0x1b0);
        _0x223e86[_0x18e171(0x19d)](_0x20a8c3);
        _0x223e86[_0x18e171(0x19d)](_0x276ed3);
        _0x5f234e[_0x18e171(0x19d)](_0x223e86);
        const _0x2d58c3 = document[_0x18e171(0x313)]('div');
        _0x2d58c3[_0x18e171(0x2ea)] = 'panel';
        if (_0x1b5202[_0x18e171(0x1a4)])
            _0x2d58c3[_0x18e171(0x17f)]['add'](_0x18e171(0x29c));
        const _0x27e42a = document[_0x18e171(0x313)](_0x18e171(0x19c));
        _0x27e42a['id'] = _0x18e171(0x414);
        _0x27e42a['className'] = _0x18e171(0x26d);
        const _0x2763af = document[_0x18e171(0x313)](_0x18e171(0x4c8));
        _0x2763af[_0x18e171(0x2ea)] = _0x18e171(0x3e8);
        _0x2763af['innerText'] = '⚙️';
        _0x2763af[_0x18e171(0x3b8)] = _0x18e171(0x123);
        _0x2763af[_0x18e171(0x3f0)](_0x18e171(0x3e9), _0x3e04d2 => {
            const _0x20af77 = _0x18e171;
            _0x3e04d2['stopPropagation']();
            const _0x11d954 = _0x5f234e[_0x20af77(0x1d2)](_0x20af77(0x163));
            if (_0x11d954) {
                _0x11d954[_0x20af77(0x4d6)][_0x20af77(0x172)] = _0x11d954['style'][_0x20af77(0x172)] === 'block' ? _0x20af77(0x3d9) : _0x20af77(0x200);
                _0x5f234e[_0x20af77(0x1d2)](_0x20af77(0x18e))['value'] = _0x1b5202[_0x20af77(0x399)];
                _0x5f234e[_0x20af77(0x1d2)](_0x20af77(0x275))['value'] = _0x1b5202[_0x20af77(0x210)]['toString']();
                _0x5f234e[_0x20af77(0x1d2)]('opt-theme')['value'] = _0x1b5202['theme'] || _0x20af77(0x3a2);
                _0x5f234e[_0x20af77(0x1d2)](_0x20af77(0x316))[_0x20af77(0x1ca)] = !!_0x1b5202[_0x20af77(0x1a4)];
            }
        });
        _0x2763af[_0x18e171(0x3f0)](_0x18e171(0x3e9), () => {
            const _0x19d504 = _0x18e171;
            _0x5f234e[_0x19d504(0x1d2)]('mr-farm-popup')[_0x19d504(0x4d6)][_0x19d504(0x172)] = _0x19d504(0x3d9);
        });
        _0x27e42a[_0x18e171(0x19d)](_0x2763af);
        const _0x2f602d = document[_0x18e171(0x313)](_0x18e171(0x4c8));
        _0x2f602d[_0x18e171(0x2ea)] = _0x18e171(0x3e8);
        _0x2f602d['style'][_0x18e171(0x386)] = '26px';
        _0x2f602d[_0x18e171(0x372)] = '🌱';
        _0x2f602d[_0x18e171(0x3b8)] = _0x18e171(0x2e8);
        _0x2f602d[_0x18e171(0x3f0)](_0x18e171(0x3e9), _0x51fcba => {
            const _0x3894d2 = _0x18e171;
            _0x51fcba[_0x3894d2(0x435)]();
            const _0x17a977 = _0x5f234e[_0x3894d2(0x1d2)]('mr-farm-popup');
            _0x5f234e[_0x3894d2(0x1d2)]('mr-settings-popup')[_0x3894d2(0x4d6)][_0x3894d2(0x172)] = _0x3894d2(0x3d9);
            _0x17a977['style'][_0x3894d2(0x172)] = _0x17a977[_0x3894d2(0x4d6)]['display'] === _0x3894d2(0x200) ? _0x3894d2(0x3d9) : _0x3894d2(0x200);
            _0x5f234e[_0x3894d2(0x1d2)](_0x3894d2(0x3c3))[_0x3894d2(0x10c)] = _0x1b5202[_0x3894d2(0x175)] || _0x3894d2(0x1a2);
            _0x5f234e['getElementById'](_0x3894d2(0x291))[_0x3894d2(0x10c)] = _0x1b5202['crop'] || _0x3894d2(0x431);
            _0x5f234e[_0x3894d2(0x1d2)](_0x3894d2(0x39b))['value'] = _0x1b5202[_0x3894d2(0x202)] || _0x3894d2(0x284);
            _0x5f234e[_0x3894d2(0x1d2)](_0x3894d2(0x3e7))[_0x3894d2(0x10c)] = _0x1b5202[_0x3894d2(0x481)] || 'on';
            _0x5f234e['getElementById'](_0x3894d2(0x2ba))[_0x3894d2(0x10c)] = _0x1b5202[_0x3894d2(0x2a8)] || _0x3894d2(0x4bd);
        });
        _0x27e42a[_0x18e171(0x19d)](_0x2f602d);
        const _0x1081d0 = document[_0x18e171(0x313)](_0x18e171(0x4c8));
        _0x1081d0[_0x18e171(0x2ea)] = _0x18e171(0x42b);
        _0x1081d0[_0x18e171(0x372)] = '—';
        _0x1081d0['title'] = _0x18e171(0x49f);
        _0x1081d0[_0x18e171(0x3f0)]('click', _0x2f2784 => {
            const _0x4e58e1 = _0x18e171;
            _0x2f2784[_0x4e58e1(0x435)]();
            _0x2d58c3[_0x4e58e1(0x17f)][_0x4e58e1(0x326)]('minimized');
            _0x1081d0[_0x4e58e1(0x372)] = _0x2d58c3[_0x4e58e1(0x17f)]['contains'](_0x4e58e1(0x4bb)) ? '🗖' : '—';
        });
        _0x27e42a[_0x18e171(0x19d)](_0x1081d0);
        _0x27e42a[_0x18e171(0x46b)](_0x18e171(0x42e), '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-fill\x22\x20id=\x22mr-shift-fill\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-text\x22\x20id=\x22mr-shift-text\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-sub\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20');
        _0x2d58c3[_0x18e171(0x19d)](_0x27e42a);
        const _0x2e08a3 = document[_0x18e171(0x313)]('div');
        _0x2e08a3[_0x18e171(0x2ea)] = 'info-zone';
        const _0x14dc91 = document[_0x18e171(0x313)](_0x18e171(0x19c));
        _0x14dc91[_0x18e171(0x2ea)] = _0x18e171(0x15b);
        _0x14dc91[_0x18e171(0x2d7)] = '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TIME\x20LEFT</div>';
        const _0x2a9532 = document[_0x18e171(0x313)]('div');
        _0x2a9532['id'] = _0x18e171(0x4a1);
        _0x2a9532[_0x18e171(0x2ea)] = _0x18e171(0x3f2);
        _0x2a9532[_0x18e171(0x372)] = _0x18e171(0x37e);
        _0x14dc91['appendChild'](_0x2a9532);
        _0x2e08a3['appendChild'](_0x14dc91);
        const _0x4c021f = document[_0x18e171(0x313)]('div');
        _0x4c021f[_0x18e171(0x2ea)] = _0x18e171(0x3b3);
        _0x4c021f[_0x18e171(0x2d7)] = _0x18e171(0x397);
        const _0x34a69f = document[_0x18e171(0x313)](_0x18e171(0x19c));
        _0x34a69f['id'] = 'mr-gap';
        _0x34a69f[_0x18e171(0x2ea)] = _0x18e171(0x1ff);
        _0x34a69f[_0x18e171(0x3b8)] = _0x18e171(0x342);
        _0x34a69f['innerText'] = '--';
        _0x34a69f['addEventListener']('click', _0x481a03 => {
            const _0x1e870f = _0x18e171;
            _0x481a03[_0x1e870f(0x435)]();
            _0x34a69f[_0x1e870f(0x17f)][_0x1e870f(0x326)](_0x1e870f(0x3bb));
        });
        _0x4c021f['appendChild'](_0x34a69f);
        _0x2e08a3[_0x18e171(0x19d)](_0x4c021f);
        _0x2d58c3[_0x18e171(0x19d)](_0x2e08a3);
        const _0x5bb015 = document['createElement'](_0x18e171(0x19c));
        _0x5bb015[_0x18e171(0x2ea)] = _0x18e171(0x196);
        _0x5bb015[_0x18e171(0x3b8)] = _0x1b5202[_0x18e171(0x1a4)] ? _0x18e171(0x3df) : _0x18e171(0x16e);
        _0x5bb015[_0x18e171(0x2d7)] = '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-1\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-1\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-2\x22\x20style=\x22display:none;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-2\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-marker\x22\x20id=\x22mr-marker-target\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-target\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-deadline\x22\x20id=\x22mr-marker-deadline\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-deadline\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-yellow\x22\x20id=\x22mr-marker-yellow\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-red-warn\x22\x20id=\x22mr-marker-red-warn\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-details\x22\x20id=\x22mr-progress-details\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#FF991F;\x22><span>🎯\x20To\x20Target:</span>\x20<span\x20id=\x22det-target\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#DE350B;\x22><span>🚨\x20To\x20Deadline:</span>\x20<span\x20id=\x22det-deadline\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20';
        const _0x546017 = (_0xb19814 = ![]) => {
            const _0x58c6bb = _0x18e171;
            if (_0x1b5202['alwaysExpand'])
                return;
            if (_0xb19814 || _0x2d58c3[_0x58c6bb(0x17f)][_0x58c6bb(0x472)](_0x58c6bb(0x29c))) {
                _0x2d58c3[_0x58c6bb(0x17f)][_0x58c6bb(0x4b1)](_0x58c6bb(0x29c));
                if (_0x4306ee) {
                    clearTimeout(_0x4306ee);
                    _0x4306ee = null;
                }
            } else {
                _0x2d58c3['classList'][_0x58c6bb(0x2b2)](_0x58c6bb(0x29c));
                if (_0x4306ee)
                    clearTimeout(_0x4306ee);
                _0x4306ee = setTimeout(() => {
                    _0x546017(!![]);
                }, 0x1b58);
            }
        };
        _0x5bb015['addEventListener'](_0x18e171(0x3e9), _0x300ff0 => {
            _0x300ff0['stopPropagation']();
            _0x546017();
        });
        _0x2d58c3[_0x18e171(0x19d)](_0x5bb015);
        const _0x3851ce = document[_0x18e171(0x313)](_0x18e171(0x19c));
        _0x3851ce[_0x18e171(0x2ea)] = _0x18e171(0x300);
        _0x3851ce['id'] = _0x18e171(0x3db);
        _0x3851ce[_0x18e171(0x3f0)](_0x18e171(0x3e9), _0x3e5407 => {
            const _0x1507b9 = _0x18e171;
            const _0x42c48f = _0x3e5407[_0x1507b9(0x478)]['closest'] && _0x3e5407[_0x1507b9(0x478)][_0x1507b9(0x21f)](_0x1507b9(0x1b8));
            if (_0x42c48f && _0x1b5202[_0x1507b9(0x481)] !== 'off') {
                _0x3e5407[_0x1507b9(0x435)]();
                _0x1fa744(_0x42c48f);
            }
        });
        _0x2d58c3[_0x18e171(0x19d)](_0x3851ce);
        const _0x43d3dd = document[_0x18e171(0x313)](_0x18e171(0x19c));
        _0x43d3dd[_0x18e171(0x2ea)] = _0x18e171(0x492);
        const _0x2a13a9 = _0x21a54e('U', _0x18e171(0x26a), () => _0x5cf32c(_0x18e171(0x43f), ![]), () => _0x21cc7b(_0x18e171(0x43f), ![]), () => _0x5cf32c('U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery', !![]));
        const _0x414741 = _0x21a54e('Z', _0x18e171(0x26a), () => _0x5cf32c(_0x18e171(0x252), ![]), () => _0x21cc7b(_0x18e171(0x252), ![]), () => _0x5cf32c(_0x18e171(0x252), !![]));
        const _0x22cd68 = _0x21a54e('S', 'Click:\x20Short\x20Form\x20|\x20Dbl-Click:\x20Detailed\x20Form', _0x346a0a, _0x1d30e2);
        _0x43d3dd['appendChild'](_0x2a13a9);
        _0x43d3dd['appendChild'](_0x414741);
        _0x43d3dd[_0x18e171(0x19d)](_0x22cd68);
        _0x2d58c3[_0x18e171(0x19d)](_0x43d3dd);
        const _0x41020a = document[_0x18e171(0x313)](_0x18e171(0x19c));
        _0x41020a[_0x18e171(0x2ea)] = 'settings-popup';
        _0x41020a['id'] = _0x18e171(0x163);
        _0x41020a['innerHTML'] = _0x18e171(0x20f);
        _0x5f234e[_0x18e171(0x19d)](_0x41020a);
        const _0x2cd6b5 = document[_0x18e171(0x313)](_0x18e171(0x19c));
        _0x2cd6b5[_0x18e171(0x2ea)] = _0x18e171(0x463);
        _0x2cd6b5['id'] = _0x18e171(0x4b9);
        _0x2cd6b5[_0x18e171(0x2d7)] = _0x18e171(0x379)[_0x18e171(0x256)](Object[_0x18e171(0x143)](_0x116432)['map'](([_0x1ec424, _0x3a7d75]) => _0x18e171(0x42d)[_0x18e171(0x256)](_0x1ec424, '\x22>')['concat'](_0x3a7d75, _0x18e171(0x12b)))[_0x18e171(0x427)](''), _0x18e171(0x41b));
        _0x2cd6b5[_0x18e171(0x3f0)](_0x18e171(0x3e9), _0x49c845 => _0x49c845[_0x18e171(0x435)]());
        _0x2cd6b5['style'][_0x18e171(0x386)] = _0x1b5202[_0x18e171(0x399)] === _0x18e171(0x386) ? '0' : _0x18e171(0x1de);
        _0x2cd6b5[_0x18e171(0x4d6)]['right'] = _0x1b5202[_0x18e171(0x399)] === _0x18e171(0x386) ? 'auto' : '0';
        _0x5f234e[_0x18e171(0x19d)](_0x2cd6b5);
        _0x5f234e['appendChild'](_0x2d58c3);
        if (_0x1b5202[_0x18e171(0x399)] === 'left') {
            _0x41020a[_0x18e171(0x4d6)][_0x18e171(0x29b)] = 'auto';
            _0x41020a[_0x18e171(0x4d6)][_0x18e171(0x386)] = '0';
        } else {
            _0x41020a[_0x18e171(0x4d6)][_0x18e171(0x386)] = 'auto';
            _0x41020a[_0x18e171(0x4d6)]['right'] = '0';
        }
        _0x5f234e['getElementById'](_0x18e171(0x426))[_0x18e171(0x3f0)](_0x18e171(0x3e9), _0xe23ad4 => {
            const _0x4677b2 = _0x18e171;
            _0xe23ad4[_0x4677b2(0x435)]();
            const _0x76235f = _0x5f234e['getElementById'](_0x4677b2(0x18e))[_0x4677b2(0x10c)];
            const _0x16ccc7 = parseFloat(_0x5f234e[_0x4677b2(0x1d2)]('opt-scale')[_0x4677b2(0x10c)]);
            const _0x1391ed = _0x5f234e['getElementById'](_0x4677b2(0x316))[_0x4677b2(0x1ca)];
            const _0xcb5e92 = _0x5f234e[_0x4677b2(0x1d2)](_0x4677b2(0x418))[_0x4677b2(0x10c)];
            _0x5f234e[_0x4677b2(0x1d2)](_0x4677b2(0x163))[_0x4677b2(0x4d6)]['display'] = _0x4677b2(0x3d9);
            _0xb67ea0({
                'position': _0x76235f,
                'scale': _0x16ccc7,
                'alwaysExpand': _0x1391ed,
                'theme': _0xcb5e92
            });
        });
        _0x5f234e['getElementById'](_0x18e171(0x2c0))[_0x18e171(0x3f0)](_0x18e171(0x3e9), _0x36193e => {
            const _0x2b5891 = _0x18e171;
            _0x36193e[_0x2b5891(0x435)]();
            _0x2cd6b5['style'][_0x2b5891(0x172)] = 'none';
            _0xb67ea0({
                'view': _0x5f234e[_0x2b5891(0x1d2)]('opt-view')[_0x2b5891(0x10c)],
                'crop': _0x5f234e[_0x2b5891(0x1d2)](_0x2b5891(0x291))['value'],
                'motion': _0x5f234e['getElementById'](_0x2b5891(0x39b))[_0x2b5891(0x10c)],
                'fun': _0x5f234e['getElementById'](_0x2b5891(0x3e7))[_0x2b5891(0x10c)],
                'pet': _0x5f234e[_0x2b5891(0x1d2)](_0x2b5891(0x2ba))['value']
            });
        });
        _0x5f234e['getElementById'](_0x18e171(0x17d))[_0x18e171(0x3f0)](_0x18e171(0x3e9), _0x17cdea => {
            const _0x1e1401 = _0x18e171;
            _0x17cdea['stopPropagation']();
            _0x2cd6b5[_0x1e1401(0x4d6)][_0x1e1401(0x172)] = _0x1e1401(0x3d9);
        });
        _0x5f234e[_0x18e171(0x1d2)]('btn-cancel-cfg')[_0x18e171(0x3f0)](_0x18e171(0x3e9), _0x251285 => {
            const _0x31b69f = _0x18e171;
            _0x251285[_0x31b69f(0x435)]();
            _0x5f234e[_0x31b69f(0x1d2)](_0x31b69f(0x163))[_0x31b69f(0x4d6)][_0x31b69f(0x172)] = _0x31b69f(0x3d9);
        });
        _0x5f234e[_0x18e171(0x1d2)](_0x18e171(0x440))[_0x18e171(0x3f0)]('click', _0x276ce8 => _0x276ce8[_0x18e171(0x435)]());
    }
    function _0x21a54e(_0x4763a9, _0x19ac38, _0x322bd2, _0x1da6cd, _0x213d4e = null) {
        const _0x28361f = _0xd1e6d3;
        const _0x522794 = document[_0x28361f(0x313)](_0x28361f(0x4c8));
        _0x522794[_0x28361f(0x2ea)] = 'btn-tool';
        _0x522794[_0x28361f(0x2d7)] = _0x4763a9;
        _0x522794[_0x28361f(0x2b5)]['key'] = _0x4763a9;
        _0x522794[_0x28361f(0x3b8)] = ''[_0x28361f(0x256)](_0x19ac38, _0x28361f(0x469))[_0x28361f(0x256)](_0x4763a9, _0x28361f(0x1dd))[_0x28361f(0x256)](_0x213d4e ? _0x28361f(0x32f)[_0x28361f(0x256)](_0x4763a9, _0x28361f(0x137)) : '');
        let _0x27ec71 = null;
        _0x522794[_0x28361f(0x3f0)](_0x28361f(0x3e9), _0x238bee => {
            const _0xc2f4ab = _0x28361f;
            _0x238bee[_0xc2f4ab(0x435)]();
            _0x238bee[_0xc2f4ab(0x455)]();
            if (_0x27ec71)
                clearTimeout(_0x27ec71);
            _0x27ec71 = setTimeout(() => {
                _0x322bd2();
            }, 0xfa);
        });
        _0x522794[_0x28361f(0x3f0)]('dblclick', _0x5adb96 => {
            const _0x23a924 = _0x28361f;
            _0x5adb96[_0x23a924(0x435)]();
            _0x5adb96[_0x23a924(0x455)]();
            if (_0x27ec71)
                clearTimeout(_0x27ec71);
            _0x1da6cd();
        });
        if (_0x213d4e) {
            _0x522794[_0x28361f(0x3f0)](_0x28361f(0x330), _0x1b8bba => {
                const _0x4dd4a6 = _0x28361f;
                _0x1b8bba[_0x4dd4a6(0x435)]();
                _0x1b8bba[_0x4dd4a6(0x455)]();
                _0x213d4e();
            });
        }
        return _0x522794;
    }
    function _0x4add8a(_0x120b21, _0x492026 = ![]) {
        const _0x1f0d06 = _0xd1e6d3;
        if (!_0x52f410)
            return null;
        let _0x21d89d = [_0x120b21];
        const _0x275ae4 = _0x33131b(_0x52f410);
        _0x21d89d['push'](_0x275ae4[_0x1f0d06(0x309)]);
        _0x21d89d[_0x1f0d06(0x4ad)](_0x275ae4[_0x1f0d06(0x177)]);
        _0x21d89d[_0x1f0d06(0x4ad)](_0x275ae4[_0x1f0d06(0x142)]);
        if (_0x5f01e9)
            _0x21d89d[_0x1f0d06(0x4ad)](_0x5f01e9);
        if (_0x49ded6 && !_0x492026)
            _0x21d89d[_0x1f0d06(0x4ad)](_0x49ded6);
        return _0x21d89d[_0x1f0d06(0x427)]('\x5c');
    }
    function _0x5cf32c(_0x3bedce, _0x5f077e = ![]) {
        const _0x5edaed = _0xd1e6d3;
        const _0x394005 = _0x4add8a(_0x3bedce, _0x5f077e);
        if (!_0x394005)
            return;
        const _0x1f0c77 = /OPR\//i[_0x5edaed(0x3f5)](navigator[_0x5edaed(0x1ab)]) || /Opera/i[_0x5edaed(0x3f5)](navigator[_0x5edaed(0x1ab)]);
        if (_0x1f0c77) {
            const _0x2d03f2 = document[_0x5edaed(0x313)]('a');
            _0x2d03f2[_0x5edaed(0x369)] = _0x5edaed(0x337) + encodeURIComponent(_0x394005);
            _0x2d03f2[_0x5edaed(0x478)] = _0x5edaed(0x361);
            _0x2d03f2['rel'] = 'noopener\x20noreferrer';
            document[_0x5edaed(0x304)][_0x5edaed(0x19d)](_0x2d03f2);
            _0x2d03f2[_0x5edaed(0x3e9)]();
            setTimeout(() => _0x2d03f2[_0x5edaed(0x4b1)](), 0x1f4);
        } else {
            let _0x11d60f = document[_0x5edaed(0x1d2)]('mr-folder-iframe');
            if (!_0x11d60f) {
                _0x11d60f = document['createElement'](_0x5edaed(0x127));
                _0x11d60f['id'] = _0x5edaed(0x24f);
                _0x11d60f['style'][_0x5edaed(0x172)] = 'none';
                document[_0x5edaed(0x304)][_0x5edaed(0x19d)](_0x11d60f);
            }
            _0x11d60f[_0x5edaed(0x371)] = _0x5edaed(0x3cf);
            setTimeout(() => {
                const _0x464e8b = _0x5edaed;
                _0x11d60f[_0x464e8b(0x371)] = _0x464e8b(0x337) + encodeURIComponent(_0x394005);
            }, 0x32);
        }
        _0x314e81(_0x5edaed(0x12c));
    }
    function _0x21cc7b(_0xc421e3, _0x191b66 = ![]) {
        const _0x1a93c6 = _0xd1e6d3;
        const _0x442b93 = _0x4add8a(_0xc421e3, _0x191b66);
        if (_0x442b93) {
            navigator[_0x1a93c6(0x238)]['writeText'](_0x442b93)['then'](() => _0x314e81(_0x1a93c6(0x183)));
        }
    }
    function _0x346a0a() {
        const _0x557b19 = _0xd1e6d3;
        let _0x2cece6 = _0x557b19(0x2ab);
        let _0x49e428 = '🟢';
        if (_0x5cb921) {
            const _0x3c4a6a = _0x33131b(_0x5cb921);
            let _0x31e3bc = Math[_0x557b19(0x297)]((_0x5cb921['getTime']() - Date['now']()) / 0xea60);
            let _0xf65719 = _0x31e3bc < 0x0 ? 0x0 : _0x31e3bc;
            let _0x333c74 = Math[_0x557b19(0x297)](_0xf65719 / 0x3c);
            let _0x26bcca = _0xf65719 % 0x3c;
            let _0x4ec4fe = '('[_0x557b19(0x256)](_0x333c74 > 0x0 ? _0x333c74 + 'h\x20' : '')[_0x557b19(0x256)](_0x26bcca, _0x557b19(0x3ac));
            if (_0xf65719 > 0x3c)
                _0x49e428 = '🟢';
            else if (_0xf65719 > 0x1e)
                _0x49e428 = '🟡';
            else
                _0x49e428 = '🔴';
            _0x2cece6 = ''[_0x557b19(0x256)](_0x3c4a6a[_0x557b19(0x191)], ':')[_0x557b19(0x256)](_0x3c4a6a[_0x557b19(0x43e)], '\x20')[_0x557b19(0x256)](_0x4ec4fe);
        }
        navigator[_0x557b19(0x238)][_0x557b19(0x182)](''['concat'](location['href'], _0x557b19(0x1c3))[_0x557b19(0x256)](_0x2cece6, '\x20')[_0x557b19(0x256)](_0x49e428))[_0x557b19(0x1a8)](() => _0x314e81(_0x557b19(0x18a)));
    }
    function _0x1d30e2() {
        const _0x1f9948 = _0xd1e6d3;
        const _0xb93dd8 = _0x5f01e9 ? _0x5f01e9 : _0x1f9948(0x2ab);
        let _0x3a610c = _0x1f9948(0x2ab), _0x4b3f34 = 'N/A', _0x49f572 = '🟢';
        if (_0x5cb921) {
            const _0x1724dd = _0x33131b(_0x5cb921);
            let _0x5a9121 = Math[_0x1f9948(0x297)]((_0x5cb921[_0x1f9948(0x1a7)]() - Date[_0x1f9948(0x340)]()) / 0xea60);
            let _0x1b1024 = _0x5a9121 < 0x0 ? 0x0 : _0x5a9121;
            let _0x58ce57 = Math[_0x1f9948(0x297)](_0x1b1024 / 0x3c);
            let _0x10129a = _0x1b1024 % 0x3c;
            let _0x179529 = '('[_0x1f9948(0x256)](_0x58ce57 > 0x0 ? _0x58ce57 + 'h\x20' : '')[_0x1f9948(0x256)](_0x10129a, _0x1f9948(0x3ac));
            let _0x1095dd = '(<b>'[_0x1f9948(0x256)](_0x58ce57 > 0x0 ? _0x58ce57 + 'h\x20' : '')[_0x1f9948(0x256)](_0x10129a, _0x1f9948(0x114));
            if (_0x1b1024 > 0x3c)
                _0x49f572 = '🟢';
            else if (_0x1b1024 > 0x1e)
                _0x49f572 = '🟡';
            else
                _0x49f572 = '🔴';
            _0x3a610c = ''[_0x1f9948(0x256)](_0x1724dd['hour'], ':')[_0x1f9948(0x256)](_0x1724dd[_0x1f9948(0x43e)], '\x20')[_0x1f9948(0x256)](_0x179529, ',\x20')['concat'](_0x1724dd['day'], '/')[_0x1f9948(0x256)](_0x1724dd[_0x1f9948(0x177)], '/')['concat'](_0x1724dd[_0x1f9948(0x309)]);
            _0x4b3f34 = ''[_0x1f9948(0x256)](_0x1724dd[_0x1f9948(0x191)], ':')[_0x1f9948(0x256)](_0x1724dd['minute'], '\x20')['concat'](_0x1095dd, ',\x20')[_0x1f9948(0x256)](_0x1724dd[_0x1f9948(0x142)], '/')[_0x1f9948(0x256)](_0x1724dd[_0x1f9948(0x177)], '/')[_0x1f9948(0x256)](_0x1724dd['year']);
        }
        const _0x33e195 = _0x1f9948(0x305)[_0x1f9948(0x256)](_0x8da9ee, ',\x0aCould\x20you\x20please\x20help\x20with\x20this\x20QC2?\x0a•\x20')[_0x1f9948(0x256)](location[_0x1f9948(0x369)], ',\x20')[_0x1f9948(0x256)](_0xb93dd8, '\x0a•\x20Deadline:\x20')[_0x1f9948(0x256)](_0x3a610c, '\x20')[_0x1f9948(0x256)](_0x49f572, _0x1f9948(0x267));
        const _0xff943d = 'Hi\x20'['concat'](_0x8da9ee, _0x1f9948(0x2f3))[_0x1f9948(0x256)](location[_0x1f9948(0x369)], '\x22>')[_0x1f9948(0x256)](location[_0x1f9948(0x369)], _0x1f9948(0x1a9))[_0x1f9948(0x256)](_0xb93dd8, _0x1f9948(0x20a))['concat'](_0x4b3f34, '\x20')[_0x1f9948(0x256)](_0x49f572, _0x1f9948(0x4b2));
        try {
            const _0x35c18d = new ClipboardItem({
                'text/plain': new Blob([_0x33e195], { 'type': _0x1f9948(0x23a) }),
                'text/html': new Blob([_0xff943d], { 'type': _0x1f9948(0x1cf) })
            });
            navigator[_0x1f9948(0x238)][_0x1f9948(0x47d)]([_0x35c18d])[_0x1f9948(0x1a8)](() => _0x314e81('Copied\x20Full\x20Slack!'));
        } catch (_0x46574e) {
            navigator[_0x1f9948(0x238)][_0x1f9948(0x182)](_0x33e195);
            _0x314e81('Copied\x20Full\x20Slack!');
        }
    }
    function _0x314e81(_0x11a346) {
        const _0xc6ef87 = _0xd1e6d3;
        if (!_0x5f234e)
            return;
        let _0x510207 = document[_0xc6ef87(0x313)]('div');
        _0x510207[_0xc6ef87(0x372)] = _0x11a346;
        _0x510207[_0xc6ef87(0x4d6)][_0xc6ef87(0x3a5)] = _0xc6ef87(0x4c7);
        _0x5f234e[_0xc6ef87(0x19d)](_0x510207);
        setTimeout(() => {
            const _0x3760e2 = _0xc6ef87;
            _0x510207[_0x3760e2(0x4d6)][_0x3760e2(0x1e8)] = _0x3760e2(0x360);
            _0x510207['style'][_0x3760e2(0x34a)] = '1';
        }, 0xa);
        setTimeout(() => {
            const _0x427513 = _0xc6ef87;
            _0x510207[_0x427513(0x4d6)][_0x427513(0x34a)] = '0';
            _0x510207[_0x427513(0x4d6)][_0x427513(0x1e8)] = '-30px';
            setTimeout(() => _0x510207[_0x427513(0x4b1)](), 0x12c);
        }, 0x7d0);
    }
    function _0x53c748(_0xdd7153) {
        const _0x30880d = _0xd1e6d3;
        if (_0x100846[_0x30880d(0x23b)] === _0xdd7153) {
            let _0x31c966 = document[_0x30880d(0x169)](_0x30880d(0x3ce));
            if (_0x31c966 && _0x31c966['href'] === _0x100846[_0x30880d(0x3d3)])
                return;
        }
        const _0x279ffd = document['createElement'](_0x30880d(0x2cb));
        _0x279ffd[_0x30880d(0x430)] = 0x40;
        _0x279ffd['width'] = 0x40;
        const _0x1500b4 = _0x279ffd[_0x30880d(0x4c3)]('2d');
        _0x1500b4[_0x30880d(0x48f)] = _0x30880d(0x355);
        _0x1500b4[_0x30880d(0x166)](_0xdd7153, 0x0, 0x37);
        const _0x3bee1b = _0x279ffd[_0x30880d(0x15d)]();
        let _0x4ee98a = document[_0x30880d(0x169)](_0x30880d(0x3ce));
        if (!_0x4ee98a) {
            _0x4ee98a = document['createElement']('link');
            _0x4ee98a[_0x30880d(0x4bc)] = _0x30880d(0x147);
            document[_0x30880d(0x1be)]['appendChild'](_0x4ee98a);
        }
        _0x4ee98a[_0x30880d(0x11b)] = _0x30880d(0x4cd);
        _0x4ee98a['href'] = _0x3bee1b;
        _0x100846[_0x30880d(0x23b)] = _0xdd7153;
        _0x100846[_0x30880d(0x3d3)] = _0x3bee1b;
    }
    function _0xe0dee2() {
        const _0x20e93e = _0xd1e6d3;
        if (_0x100846[_0x20e93e(0x23b)] === _0x20e93e(0x269))
            return;
        let _0x22f6b6 = document[_0x20e93e(0x169)](_0x20e93e(0x3ce));
        if (_0x22f6b6)
            _0x22f6b6[_0x20e93e(0x369)] = _0x20e93e(0x394);
        _0x100846[_0x20e93e(0x23b)] = _0x20e93e(0x269);
        _0x100846['url'] = _0x20e93e(0x394);
    }
    function _0xcf2980(_0x3db7d0, _0xb9617) {
        const _0x1be214 = _0xd1e6d3;
        const _0x3bd813 = _0x5f01e9 ? '['[_0x1be214(0x256)](_0x5f01e9, ']\x20') : '';
        const _0x4c12ff = _0x49ded6 ? _0x49ded6 : _0x1be214(0x2ab);
        GM_notification({
            'title': ''[_0x1be214(0x256)](_0xb9617, '\x20Deadline\x20in\x20')[_0x1be214(0x256)](_0x3db7d0, 'm!'),
            'text': _0x1be214(0x45a)[_0x1be214(0x256)](_0x3bd813)[_0x1be214(0x256)](_0x4c12ff, _0x1be214(0x195))[_0x1be214(0x256)](_0x26ca2c, _0x1be214(0x38d))[_0x1be214(0x256)](_0x8da9ee),
            'timeout': 0x2710
        });
    }
    function _0x1ac715(_0x1c316e) {
        const _0x4df4cd = _0xd1e6d3;
        if (!_0x5f234e)
            return;
        const _0x314f44 = _0x5f234e[_0x4df4cd(0x169)]('.progress-container');
        const _0x507e0e = _0x5f234e['getElementById'](_0x4df4cd(0x1fd));
        const _0x7a58df = _0x5f234e[_0x4df4cd(0x1d2)](_0x4df4cd(0x38f));
        const _0x476021 = _0x5f234e['getElementById'](_0x4df4cd(0x133));
        const _0x291386 = _0x5f234e['getElementById'](_0x4df4cd(0x445));
        const _0x32645a = _0x5f234e[_0x4df4cd(0x1d2)]('det-target');
        const _0x1dd474 = _0x5f234e[_0x4df4cd(0x1d2)](_0x4df4cd(0x2c2));
        const _0x521918 = _0x5f234e[_0x4df4cd(0x1d2)](_0x4df4cd(0x281));
        const _0x14f66e = _0x5f234e[_0x4df4cd(0x1d2)](_0x4df4cd(0x2bf));
        if (!_0x476021 || !_0x314f44)
            return;
        if (!_0x5cb921 || !_0x42836d || !_0x1c316e) {
            _0x476021[_0x4df4cd(0x4d6)][_0x4df4cd(0x434)] = '0%';
            _0x291386[_0x4df4cd(0x4d6)][_0x4df4cd(0x434)] = '0%';
            _0x314f44[_0x4df4cd(0x4d6)][_0x4df4cd(0x172)] = _0x4df4cd(0x200);
            return;
        }
        const _0x813161 = _0x5cb921[_0x4df4cd(0x1a7)]();
        const _0xc57930 = _0x42836d[_0x4df4cd(0x1a7)]();
        const _0x1c5999 = _0x1c316e;
        if (_0x521918) {
            const _0x3d0f74 = _0x33131b(_0x42836d);
            _0x521918[_0x4df4cd(0x372)] = ''[_0x4df4cd(0x256)](_0x3d0f74[_0x4df4cd(0x191)], ':')[_0x4df4cd(0x256)](_0x3d0f74[_0x4df4cd(0x43e)]);
        }
        if (_0x14f66e) {
            const _0x7ecef4 = _0x33131b(_0x5cb921);
            _0x14f66e['innerText'] = ''[_0x4df4cd(0x256)](_0x7ecef4[_0x4df4cd(0x191)], ':')[_0x4df4cd(0x256)](_0x7ecef4[_0x4df4cd(0x43e)]);
        }
        const _0x534fdd = Math[_0x4df4cd(0x297)]((_0x813161 - _0x1c5999) / 0xea60);
        const _0x22a92d = Math[_0x4df4cd(0x297)]((_0xc57930 - _0x1c5999) / 0xea60);
        if (_0x534fdd < 0x0) {
            _0x314f44[_0x4df4cd(0x4d6)]['display'] = _0x4df4cd(0x3d9);
            return;
        } else {
            _0x314f44['style']['display'] = _0x4df4cd(0x200);
        }
        if (_0x32645a && _0x1dd474) {
            _0x32645a[_0x4df4cd(0x372)] = _0x22a92d >= 0x0 ? _0x4ee990(_0x22a92d) : _0x4df4cd(0x49a) + _0x4ee990(Math[_0x4df4cd(0x10a)](_0x22a92d));
            _0x1dd474['innerText'] = _0x4ee990(_0x534fdd);
        }
        let _0x5437c2 = _0x415bfb === !![];
        if (!_0x5437c2 && _0x52f410 && _0x5cb921) {
            const _0x6f3e06 = (_0x5cb921[_0x4df4cd(0x1a7)]() - _0x52f410[_0x4df4cd(0x1a7)]()) / 0x36ee80;
            if (_0x6f3e06 >= 23.9) {
                _0x5437c2 = !![];
            }
        }
        const _0x189aa3 = 0x36ee80;
        const _0x1eaf5f = Math[_0x4df4cd(0x4b3)](_0x1fd8e2 || _0xc57930, _0xc57930);
        const _0x12a493 = Math[_0x4df4cd(0x24a)](0x1, Math[_0x4df4cd(0x339)]((_0x813161 - _0x1eaf5f - _0x189aa3) / (0x18 * _0x189aa3)));
        if (_0x12a493 > 0x1 || _0xc57930 < _0x813161 - 0xc * _0x189aa3)
            _0x5437c2 = !![];
        const _0x6e5538 = _0x12a493 * 0xc * _0x189aa3;
        const _0x2d1d2f = _0x12a493 * 0xc;
        let _0x1c5130, _0x451f94, _0x34e788, _0x4c097b;
        if (_0x5437c2) {
            _0x7a58df[_0x4df4cd(0x4d6)][_0x4df4cd(0x172)] = _0x4df4cd(0x200);
            _0x507e0e['title'] = ''[_0x4df4cd(0x256)](_0x2d1d2f * 0x2, _0x4df4cd(0x288))[_0x4df4cd(0x256)](_0x2d1d2f, _0x4df4cd(0x3bd));
            _0x7a58df[_0x4df4cd(0x3b8)] = ''['concat'](_0x2d1d2f, 'h\x20->\x200h\x20before\x20Deadline');
            _0x1c5130 = _0x813161 - 0x2 * _0x6e5538;
            _0x451f94 = _0x813161 - _0x6e5538;
            _0x34e788 = _0x813161 - _0x6e5538;
            _0x4c097b = _0x813161;
            let _0x4dd1d3 = (_0x1c5999 - _0x1c5130) / _0x6e5538 * 0x64;
            _0x476021['style'][_0x4df4cd(0x434)] = ''[_0x4df4cd(0x256)](Math[_0x4df4cd(0x24a)](0x0, Math['min'](0x64, _0x4dd1d3)), '%');
            let _0x3d03fc = (_0x1c5999 - _0x34e788) / _0x6e5538 * 0x64;
            _0x291386['style'][_0x4df4cd(0x434)] = ''[_0x4df4cd(0x256)](Math[_0x4df4cd(0x24a)](0x0, Math[_0x4df4cd(0x4b3)](0x64, _0x3d03fc)), '%');
        } else {
            _0x7a58df['style']['display'] = _0x4df4cd(0x3d9);
            _0x507e0e['title'] = _0x4df4cd(0x3d2);
            _0x1c5130 = _0x813161 - _0x6e5538;
            _0x451f94 = _0x813161;
            _0x34e788 = null;
            _0x4c097b = null;
            let _0x53a8e6 = (_0x1c5999 - _0x1c5130) / _0x6e5538 * 0x64;
            _0x476021[_0x4df4cd(0x4d6)]['width'] = ''[_0x4df4cd(0x256)](Math['max'](0x0, Math['min'](0x64, _0x53a8e6)), '%');
            _0x291386[_0x4df4cd(0x4d6)][_0x4df4cd(0x434)] = '0%';
        }
        function _0x1b6c9e(_0x1d5158, _0x28ac09) {
            const _0x3efe01 = _0x4df4cd;
            const _0x5e7f86 = _0x5f234e[_0x3efe01(0x1d2)](_0x1d5158);
            if (!_0x5e7f86)
                return;
            if (_0x28ac09 >= _0x1c5130 && _0x28ac09 <= _0x451f94) {
                _0x507e0e[_0x3efe01(0x19d)](_0x5e7f86);
                _0x5e7f86[_0x3efe01(0x4d6)]['display'] = _0x3efe01(0x200);
                _0x5e7f86[_0x3efe01(0x4d6)]['left'] = ''['concat']((_0x28ac09 - _0x1c5130) / _0x6e5538 * 0x64, '%');
            } else if (_0x5437c2 && _0x28ac09 > _0x34e788 && _0x28ac09 <= _0x4c097b) {
                _0x7a58df[_0x3efe01(0x19d)](_0x5e7f86);
                _0x5e7f86[_0x3efe01(0x4d6)][_0x3efe01(0x172)] = _0x3efe01(0x200);
                _0x5e7f86[_0x3efe01(0x4d6)]['left'] = ''[_0x3efe01(0x256)]((_0x28ac09 - _0x34e788) / _0x6e5538 * 0x64, '%');
            } else {
                _0x5e7f86[_0x3efe01(0x4d6)][_0x3efe01(0x172)] = 'none';
            }
        }
        _0x1b6c9e(_0x4df4cd(0x3ed), _0xc57930);
        _0x1b6c9e(_0x4df4cd(0x2b0), _0x813161);
        _0x1b6c9e('mr-marker-yellow', _0xc57930 - 0x36ee80);
        _0x1b6c9e('mr-marker-red-warn', _0x813161 - 0x1b7740);
        const _0x3bdb61 = Math[_0x4df4cd(0x297)]((_0xc57930 - _0x1c5999) / 0xea60);
        let _0x442916 = '#FF991F';
        if (_0x534fdd <= 0x1e)
            _0x442916 = _0x4df4cd(0x15c);
        else if (_0x3bdb61 > 0x3c)
            _0x442916 = _0x4df4cd(0x270);
        else if (_0x3bdb61 >= 0x0)
            _0x442916 = _0x4df4cd(0x2a4);
        _0x476021[_0x4df4cd(0x4d6)][_0x4df4cd(0x2fa)](_0x4df4cd(0x285), _0x442916);
        _0x291386['style']['setProperty'](_0x4df4cd(0x285), _0x442916);
        _0x476021[_0x4df4cd(0x4d6)][_0x4df4cd(0x392)] = _0x4df4cd(0x1bc);
        _0x291386[_0x4df4cd(0x4d6)][_0x4df4cd(0x392)] = 'var(--box-bg)';
    }
    function _0x572c3c() {
        const _0x35d773 = _0xd1e6d3;
        if (!_0x5f234e)
            return;
        const _0x400878 = _0x5f234e['getElementById'](_0x35d773(0x2fd));
        if (!_0x400878)
            return;
        let _0x721962 = _0x400878['querySelector'](_0x35d773(0x1d3));
        if (!_0x721962) {
            _0x400878['innerHTML'] = _0x35d773(0x32d);
            _0x721962 = _0x400878[_0x35d773(0x169)](_0x35d773(0x1d3));
        }
        if (!_0x5cb921 || !_0x42836d) {
            _0x721962[_0x35d773(0x372)] = '--';
            _0x400878[_0x35d773(0x4d6)][_0x35d773(0x2fa)](_0x35d773(0x285), _0x35d773(0x419));
            _0x400878['style'][_0x35d773(0x2fa)](_0x35d773(0x2ae), _0x35d773(0x387));
            _0x400878[_0x35d773(0x4d6)][_0x35d773(0x392)] = _0x35d773(0x1bc);
            _0x400878[_0x35d773(0x4d6)]['color'] = _0x35d773(0x437);
            return;
        }
        const _0xfb86bd = Math[_0x35d773(0x297)]((_0x5cb921 - _0x42836d) / 0xea60);
        let _0x4ef1b1 = '#DE350B', _0x93c77c = _0x35d773(0x26b);
        if (_0xfb86bd > 0x78) {
            _0x4ef1b1 = '#22A06B';
            _0x93c77c = _0x35d773(0x26b);
        } else if (_0xfb86bd > 0x3c) {
            _0x4ef1b1 = _0x35d773(0x2a4);
            _0x93c77c = _0x35d773(0x318);
        } else if (_0xfb86bd > 0x1e) {
            _0x4ef1b1 = _0x35d773(0x303);
            _0x93c77c = _0x35d773(0x318);
        }
        let _0x35c81b = Math[_0x35d773(0x297)](_0xfb86bd / 0x3c);
        _0x721962[_0x35d773(0x372)] = _0xfb86bd >= 0x3c ? ''[_0x35d773(0x256)](_0x35c81b, 'h+') : ''[_0x35d773(0x256)](_0xfb86bd, 'm');
        _0x400878['style'][_0x35d773(0x2fa)]('--box-bg', _0x4ef1b1);
        _0x400878[_0x35d773(0x4d6)]['setProperty'](_0x35d773(0x2ae), _0x93c77c);
        _0x400878[_0x35d773(0x4d6)][_0x35d773(0x392)] = _0x35d773(0x1bc);
        _0x400878['style'][_0x35d773(0x23d)] = _0x35d773(0x437);
    }
    function _0x2ab856(_0x29d72e) {
        const _0x13a944 = _0xd1e6d3;
        if (!_0x5f234e)
            return;
        const _0x1c3f99 = _0x5f234e[_0x13a944(0x1d2)]('mr-timer');
        const _0x2ea73c = _0x4fbd0b();
        if (_0x29d72e === null) {
            if (_0x1c3f99) {
                _0x1c3f99['innerHTML'] = 'No\x20Data';
                _0x1c3f99['style'][_0x13a944(0x2fa)](_0x13a944(0x285), _0x13a944(0x419));
                _0x1c3f99[_0x13a944(0x4d6)][_0x13a944(0x2fa)](_0x13a944(0x2ae), _0x13a944(0x387));
                _0x1c3f99[_0x13a944(0x4d6)]['backgroundColor'] = _0x13a944(0x1bc);
                _0x1c3f99[_0x13a944(0x4d6)]['color'] = _0x13a944(0x437);
            }
            _0xe0dee2();
            _0x232048 = 0x0;
            _0x4f2272 = 0x0;
            return;
        }
        const _0x304d39 = _0x29d72e < 0x0 ? 0x0 : _0x29d72e;
        const _0x1b281b = _0x57073d(_0x304d39, _0x45abbb);
        if (_0x1c3f99) {
            if (_0x2ea73c) {
                _0x1c3f99['innerText'] = _0x13a944(0x4d4);
                const _0x187e6c = _0x5f234e[_0x13a944(0x2f5)]['classList'][_0x13a944(0x472)](_0x13a944(0x3c2));
                _0x1c3f99[_0x13a944(0x4d6)][_0x13a944(0x2fa)](_0x13a944(0x285), _0x187e6c ? _0x13a944(0x192) : _0x13a944(0x45e));
                _0x1c3f99['style'][_0x13a944(0x2fa)]('--box-color', _0x13a944(0x12e));
            } else {
                const _0x2247af = -_0x29d72e;
                _0x1c3f99[_0x13a944(0x372)] = _0x2247af > 0x0 ? _0x13a944(0x49a)['concat'](_0x2247af >= 0x5a0 ? Math[_0x13a944(0x297)](_0x2247af / 0x5a0) + 'd' : _0x4ee990(_0x2247af)) : _0x4ee990(_0x304d39);
                _0x1c3f99[_0x13a944(0x4d6)][_0x13a944(0x2fa)]('--box-bg', _0x1b281b['bg']);
                _0x1c3f99['style'][_0x13a944(0x2fa)]('--box-color', _0x1b281b['color']);
            }
            _0x1c3f99[_0x13a944(0x4d6)][_0x13a944(0x392)] = _0x13a944(0x1bc);
            _0x1c3f99[_0x13a944(0x4d6)][_0x13a944(0x23d)] = 'var(--box-color)';
        }
        let _0x40f1e4 = document[_0x13a944(0x3b8)][_0x13a944(0x336)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')['replace'](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')[_0x13a944(0x294)]();
        let _0x5319cc = _0x2ea73c ? _0x13a944(0x4d4) : _0x4ee990(_0x29d72e);
        let _0x4c5271 = '['[_0x13a944(0x256)](_0x5319cc, ']\x20')[_0x13a944(0x256)](_0x40f1e4);
        if (document[_0x13a944(0x3b8)] !== _0x4c5271)
            document[_0x13a944(0x3b8)] = _0x4c5271;
        if (_0x2ea73c) {
            _0x53c748('🔷');
            _0x232048 = 0x0;
            _0x4f2272 = 0x0;
            return;
        }
        let _0x3c2261 = 0x0;
        if (_0x304d39 <= 0x14 && _0x304d39 > 0x0)
            _0x3c2261 = 0x3;
        else if (_0x304d39 <= 0x3c && _0x304d39 > 0x14)
            _0x3c2261 = 0x1;
        if (_0x3c2261 > 0x0) {
            if (_0x1391b5)
                _0xe0dee2();
            else
                _0x53c748(_0x1b281b[_0x13a944(0x1f6)]);
            _0x232048 = _0x3c2261;
            try {
                if (_0xdfc586 && _0x51c620['includes'](_0xdfc586) && _0x4f2272 !== _0x3c2261) {
                    const _0x134f66 = location[_0x13a944(0x4ac)][_0x13a944(0x34e)](/\/browse\/([^?#]+)/);
                    if (_0x134f66) {
                        const _0x8127ad = _0x134f66[0x1];
                        const _0x27ad86 = _0x13a944(0x277)[_0x13a944(0x256)](_0x8127ad, _0x13a944(0x13e))[_0x13a944(0x256)](_0x3c2261);
                        const _0x379562 = localStorage[_0x13a944(0x286)](_0x27ad86);
                        const _0x3f1065 = Date['now']();
                        if (!_0x379562 || _0x3f1065 - parseInt(_0x379562) > 0x36ee80) {
                            localStorage[_0x13a944(0x1a5)](_0x27ad86, _0x3f1065[_0x13a944(0x36d)]());
                            _0xcf2980(_0x304d39, _0x1b281b[_0x13a944(0x1f6)]);
                        }
                    }
                    _0x4f2272 = _0x3c2261;
                }
            } catch (_0x3e32c1) {
            }
        } else {
            _0x53c748(_0x1b281b[_0x13a944(0x1f6)]);
            _0x232048 = 0x0;
            _0x4f2272 = 0x0;
        }
    }
    function _0x4875c1() {
        const _0x34020c = _0xd1e6d3;
        const _0x548573 = document[_0x34020c(0x1d2)](_0x34020c(0x35c));
        if (!_0x548573)
            return;
        const _0x3ec507 = document[_0x34020c(0x3ae)];
        const _0x2c7dee = _0x3ec507[_0x34020c(0x375)](_0x34020c(0x4b5)) || _0x3ec507[_0x34020c(0x375)]('data-theme');
        let _0x24d690 = ![];
        if (_0x2c7dee === 'dark')
            _0x24d690 = !![];
        else if (_0x2c7dee === _0x34020c(0x48d))
            _0x24d690 = ![];
        else
            _0x24d690 = window['matchMedia'] && window[_0x34020c(0x4cb)](_0x34020c(0x22b))['matches'];
        if (_0x24d690)
            _0x548573[_0x34020c(0x17f)][_0x34020c(0x2b2)](_0x34020c(0x3c2));
        else
            _0x548573[_0x34020c(0x17f)][_0x34020c(0x4b1)](_0x34020c(0x3c2));
    }
    const _0x34b310 = _0xd1e6d3(0x257);
    let _0x3b8a70 = {
        'key': null,
        'text': ''
    };
    let _0x30d385 = null;
    function _0x2ad2ef() {
        _0x176e59 = 0x0;
        clearTimeout(_0x30d385);
        _0x30d385 = setTimeout(() => {
            _0x176e59 = 0x0;
        }, 0x7d0);
    }
    function _0x36aa6e(_0x49fc6d) {
        const _0x11d02c = _0xd1e6d3;
        const _0x32a9ac = document[_0x11d02c(0x169)](_0x34b310);
        const _0x1b82e4 = _0x32a9ac ? _0x32a9ac[_0x11d02c(0x32e)]['trim']()[_0x11d02c(0x23e)]() : '';
        if (!_0x1b82e4)
            return;
        if (_0x3b8a70[_0x11d02c(0x2ad)] === _0x49fc6d && _0x3b8a70[_0x11d02c(0x1b2)] !== _0x1b82e4)
            _0x2ad2ef();
        _0x3b8a70 = {
            'key': _0x49fc6d,
            'text': _0x1b82e4
        };
    }
    if (window[_0xd1e6d3(0x19f)]) {
        new PerformanceObserver(_0x4cbd93 => {
            const _0x1ea682 = _0xd1e6d3;
            if (_0x4cbd93[_0x1ea682(0x181)]()[_0x1ea682(0x28a)](_0x297d28 => /\/transitions(\?|$)/[_0x1ea682(0x3f5)](_0x297d28[_0x1ea682(0x35b)])))
                setTimeout(_0x2ad2ef, 0x320);
        })[_0xd1e6d3(0x22d)]({ 'entryTypes': [_0xd1e6d3(0x274)] });
    }
    function _0x40b85a() {
        const _0x464318 = _0xd1e6d3;
        if (!_0x40a22c)
            return;
        try {
            _0x1391b5 = !_0x1391b5;
            const _0x5989ef = location[_0x464318(0x4ac)][_0x464318(0x141)](_0x464318(0x388));
            const _0x28f034 = location['pathname'][_0x464318(0x141)](_0x464318(0x395));
            const _0x3bbb8e = Date[_0x464318(0x340)]();
            if (!_0x5989ef && !_0x28f034) {
                const _0x20a41f = document['getElementById'](_0x464318(0x35c));
                if (_0x20a41f)
                    _0x20a41f[_0x464318(0x4b1)]();
                _0x5f234e = null;
                _0xe0dee2();
                return;
            }
            if (_0x28f034) {
                if (location[_0x464318(0x369)] !== _0xfe23d1) {
                    _0xfe23d1 = location[_0x464318(0x369)];
                    _0x52f410 = null;
                    _0x5cb921 = null;
                    _0x42836d = null;
                    _0x5f01e9 = null;
                    _0x49ded6 = null;
                    _0x415bfb = null;
                    _0x26ca2c = _0x464318(0x4ca);
                    _0x8da9ee = _0x464318(0x4ca);
                    _0x51c620 = '';
                    _0x45abbb = null;
                    _0x1fd8e2 = null;
                    _0x26f58b = null;
                    _0x3f256f = '';
                    _0x176e59 = 0x0;
                    _0x232048 = 0x0;
                    _0x4f2272 = 0x0;
                    _0xe0dee2();
                    let _0x10d8ad = document['title'][_0x464318(0x336)](/^(?:✅|☑️|🔵|🔷|🟢|🟩|💚|🟡|🟨|💛|🟠|🟧|🧡|🔴|🟥|❤️|❕|⏳|⏰|🆘|💥|\s|\uFE0F|\u200D)+/gu, '')[_0x464318(0x336)](/^\[(?:-?(?:\d+h\s*)?\d+m|Closed)\]\s*/i, '')[_0x464318(0x294)]();
                    document[_0x464318(0x3b8)] = _0x10d8ad;
                    if (_0x5f234e) {
                        const _0x203c03 = _0x5f234e[_0x464318(0x1d2)](_0x464318(0x4a1));
                        if (_0x203c03) {
                            _0x203c03[_0x464318(0x372)] = _0x464318(0x37e);
                            _0x203c03[_0x464318(0x4d6)][_0x464318(0x392)] = _0x464318(0x419);
                            _0x203c03[_0x464318(0x4d6)]['color'] = _0x464318(0x387);
                        }
                        const _0x13245e = _0x5f234e['getElementById']('mr-fill-1');
                        const _0x590551 = _0x5f234e['getElementById'](_0x464318(0x445));
                        const _0x5d210d = _0x5f234e['getElementById'](_0x464318(0x314));
                        const _0x42c6bb = _0x5f234e[_0x464318(0x1d2)](_0x464318(0x4af));
                        const _0x42f1c4 = _0x5f234e[_0x464318(0x1d2)](_0x464318(0x428));
                        const _0x16bec0 = _0x5f234e[_0x464318(0x169)]('.progress-container');
                        if (_0x13245e)
                            _0x13245e[_0x464318(0x4d6)][_0x464318(0x434)] = '0%';
                        if (_0x590551)
                            _0x590551['style']['width'] = '0%';
                        if (_0x5d210d)
                            _0x5d210d[_0x464318(0x4d6)]['display'] = _0x464318(0x3d9);
                        if (_0x42c6bb)
                            _0x42c6bb['style'][_0x464318(0x172)] = _0x464318(0x3d9);
                        if (_0x42f1c4)
                            _0x42f1c4['style']['display'] = _0x464318(0x3d9);
                        if (_0x16bec0)
                            _0x16bec0[_0x464318(0x4d6)][_0x464318(0x172)] = _0x464318(0x200);
                        const _0x321c1d = _0x5f234e[_0x464318(0x1d2)]('mr-shift-fill');
                        if (_0x321c1d)
                            _0x321c1d[_0x464318(0x4d6)][_0x464318(0x434)] = '0%';
                        const _0x297083 = _0x5f234e['getElementById'](_0x464318(0x223));
                        if (_0x297083)
                            _0x297083['innerHTML'] = _0x464318(0x2f9);
                        const _0x1c6505 = _0x5f234e[_0x464318(0x169)]('.panel');
                        if (_0x1c6505 && !_0x1b5202[_0x464318(0x1a4)])
                            _0x1c6505[_0x464318(0x17f)][_0x464318(0x4b1)](_0x464318(0x29c));
                        if (_0x4306ee) {
                            clearTimeout(_0x4306ee);
                            _0x4306ee = null;
                        }
                    }
                }
            }
            _0xcf2bdc();
            _0x4875c1();
            if (_0x5f234e) {
                const _0x4e7d90 = _0x5f234e[_0x464318(0x169)](_0x464318(0x4c0));
                const _0x5530c9 = _0x5f234e[_0x464318(0x1d2)](_0x464318(0x374));
                if (_0x5989ef) {
                    if (_0x4e7d90)
                        _0x4e7d90['style']['display'] = 'none';
                    if (_0x5530c9) {
                        if (_0x5530c9['style'][_0x464318(0x172)] !== _0x464318(0x3e6)) {
                            _0x5530c9[_0x464318(0x4d6)][_0x464318(0x172)] = 'flex';
                        }
                        if (!_0x1073a6) {
                            _0x1a9e35(_0x3bbb8e);
                        }
                    }
                } else if (_0x28f034) {
                    if (_0x4e7d90)
                        _0x4e7d90[_0x464318(0x4d6)][_0x464318(0x172)] = _0x464318(0x3e6);
                    if (_0x5530c9)
                        _0x5530c9[_0x464318(0x4d6)][_0x464318(0x172)] = _0x464318(0x3d9);
                }
            }
            if (_0x28f034) {
                const _0x5bf049 = location[_0x464318(0x4ac)][_0x464318(0x34e)](/\/browse\/([^?#]+)/);
                if (_0x5bf049) {
                    const _0x50f061 = _0x5bf049[0x1];
                    const _0x379e5b = _0x50f061[_0x464318(0x459)]()[_0x464318(0x187)](_0x464318(0x30c));
                    let _0x1167b2 = ![];
                    _0x36aa6e(_0x50f061);
                    if (_0x176e59 === 0x0) {
                        _0x1167b2 = !![];
                    } else if (_0x379e5b && _0x45abbb) {
                        const _0x9dc12f = _0x45abbb[_0x464318(0x23e)]();
                        const _0x59ed0e = _0x9dc12f['includes'](_0x464318(0x467)) || _0x9dc12f[_0x464318(0x141)](_0x464318(0x39f)) || _0x9dc12f[_0x464318(0x141)](_0x464318(0x4ba));
                        const _0x10b397 = _0x9dc12f[_0x464318(0x141)](_0x464318(0x39d));
                        const _0x5023bb = _0x4fbd0b() || _0x10b397 ? 0x7530 : _0x59ed0e ? document[_0x464318(0x11e)] ? 0x1b58 : 0xbb8 : null;
                        if (_0x5023bb && _0x3bbb8e - _0x176e59 >= _0x5023bb)
                            _0x1167b2 = !![];
                    }
                    if (_0x1167b2 && !_0x234423) {
                        _0x1d94f0(_0x50f061);
                        _0x176e59 = _0x3bbb8e;
                    }
                    if (_0x5f234e) {
                        const _0x3a1b89 = _0x5f234e[_0x464318(0x1d2)]('mr-shift-text');
                        const _0x4458df = _0x5f234e['getElementById'](_0x464318(0x190));
                        const _0xe8009a = new Date(new Date(_0x3bbb8e)[_0x464318(0x368)](_0x464318(0x243), { 'timeZone': _0x464318(0x402) }));
                        if (_0x3a1b89 && _0x4458df) {
                            const _0x4b4cf9 = _0xe8009a[_0x464318(0x23c)](_0x464318(0x243), {
                                'hour12': ![],
                                'hour': '2-digit',
                                'minute': _0x464318(0x268)
                            });
                            const _0x1ee2af = _0x242a99();
                            _0x3a1b89[_0x464318(0x2d7)] = _0x464318(0x258)[_0x464318(0x256)](_0x4b4cf9, _0x464318(0x35d))[_0x464318(0x256)](_0x1ee2af[_0x464318(0x2f8)], _0x464318(0x2e1))[_0x464318(0x256)](_0x1ee2af[_0x464318(0x30b)], _0x464318(0x457));
                            _0x4458df['style']['width'] = ''[_0x464318(0x256)](_0x1ee2af[_0x464318(0x446)], '%');
                            if (_0x1ee2af[_0x464318(0x446)] > 0x5a)
                                _0x4458df[_0x464318(0x4d6)][_0x464318(0x392)] = _0x464318(0x30f);
                            else
                                _0x4458df[_0x464318(0x4d6)][_0x464318(0x392)] = _0x464318(0x2c3);
                        }
                    }
                    if (_0x5cb921) {
                        const _0xcd5ffc = Math['floor']((_0x5cb921['getTime']() - _0x3bbb8e) / 0xea60);
                        _0x2ab856(_0xcd5ffc);
                        _0x572c3c();
                        _0x1ac715(_0x3bbb8e);
                    } else {
                        _0x2ab856(null);
                    }
                    try {
                        _0x3511fe(_0x50f061, _0x3bbb8e);
                    } catch (_0x372529) {
                        console[_0x464318(0x2c9)]('Jira\x20Tool\x20Pro\x20-\x20Farm\x20Error:', _0x372529);
                    }
                }
            }
        } catch (_0x4d4721) {
            console[_0x464318(0x44b)](_0x464318(0x2cc), _0x4d4721);
        }
        _0x2c276c = setTimeout(_0x40b85a, 0x3e8);
    }
    const _0x428622 = [
        'M-\x20Trinh\x20Kim\x20Ngoc\x20(Mon)',
        _0xd1e6d3(0x44c)
    ];
    function _0x51ecce(_0x2ef2ac) {
        const _0xa0d453 = _0xd1e6d3;
        const _0x4d8792 = _0x188eb5 => String(_0x188eb5 || '')['normalize'](_0xa0d453(0x390))['replace'](/\s+/g, '\x20')['trim']()['toLowerCase']();
        return /^e[-\s]/i[_0xa0d453(0x3f5)](_0x2ef2ac) || _0x428622['some'](_0x2a6717 => _0x4d8792(_0x2a6717) === _0x4d8792(_0x2ef2ac));
    }
    async function _0x49e190() {
        const _0xa35d4e = _0xd1e6d3;
        if (!location[_0xa35d4e(0x4ac)][_0xa35d4e(0x141)]('/browse/') && !location[_0xa35d4e(0x4ac)][_0xa35d4e(0x141)](_0xa35d4e(0x388))) {
            setTimeout(_0x49e190, 0x3e8);
            return;
        }
        try {
            const _0x5ea431 = await fetch(_0xa35d4e(0x39e), {
                'headers': { 'Accept': 'application/json' },
                'credentials': 'same-origin'
            });
            if (_0x5ea431['ok']) {
                const _0x49018c = await _0x5ea431[_0xa35d4e(0x33a)]();
                if (_0x49018c && _0x49018c[_0xa35d4e(0x311)]) {
                    _0xdfc586 = _0x49018c[_0xa35d4e(0x311)];
                    _0x11c837 = _0x49018c[_0xa35d4e(0x24c)];
                    if (_0x51ecce(_0xdfc586)) {
                        console[_0xa35d4e(0x3a6)](_0xa35d4e(0x3ee) + _0xdfc586);
                        await _0xa651f9(_0x11c837);
                        _0x40a22c = !![];
                        _0x40b85a();
                    } else {
                        console['warn'](_0xa35d4e(0x3fe));
                    }
                }
            }
        } catch (_0x275978) {
            console[_0xa35d4e(0x44b)](_0xa35d4e(0x253), _0x275978);
            setTimeout(_0x49e190, 0x1388);
        }
    }
    function _0x877d27() {
        const _0x459a1c = _0xd1e6d3;
        if (document[_0x459a1c(0x11e)] || !_0x40a22c || Date[_0x459a1c(0x340)]() - _0x176e59 < 0x3e8)
            return;
        _0x176e59 = 0x0;
        clearTimeout(_0x2c276c);
        _0x40b85a();
    }
    document[_0xd1e6d3(0x3f0)](_0xd1e6d3(0x480), _0x877d27);
    window[_0xd1e6d3(0x3f0)](_0xd1e6d3(0x306), _0x877d27);
    let _0x3c4db6 = {
        'key': null,
        'timer': null
    };
    document['addEventListener'](_0xd1e6d3(0x3a9), _0x4d6fb6 => {
        const _0x595ffa = _0xd1e6d3;
        if (!_0x4d6fb6[_0x595ffa(0x491)] || _0x4d6fb6[_0x595ffa(0x204)] || _0x4d6fb6[_0x595ffa(0x37b)] || ![
                _0x595ffa(0x41c),
                _0x595ffa(0x347),
                _0x595ffa(0x186)
            ][_0x595ffa(0x141)](_0x4d6fb6[_0x595ffa(0x12f)]))
            return;
        if (!_0x5f234e || !location[_0x595ffa(0x4ac)][_0x595ffa(0x141)](_0x595ffa(0x395)))
            return;
        const _0x7bfd1c = _0x4d6fb6[_0x595ffa(0x12f)]['slice'](0x3);
        const _0x40048d = _0x5f234e[_0x595ffa(0x169)](_0x595ffa(0x232)['concat'](_0x7bfd1c, '\x22]'));
        if (!_0x40048d)
            return;
        _0x4d6fb6['preventDefault']();
        _0x4d6fb6[_0x595ffa(0x435)]();
        if (_0x4d6fb6['repeat'])
            return;
        const _0x443419 = _0x3e7c2d => _0x40048d['dispatchEvent'](new MouseEvent(_0x3e7c2d, {
            'bubbles': !![],
            'cancelable': !![]
        }));
        if (_0x4d6fb6[_0x595ffa(0x2de)]) {
            _0x443419('contextmenu');
            return;
        }
        if (_0x3c4db6[_0x595ffa(0x2ad)] === _0x7bfd1c && _0x3c4db6['timer']) {
            clearTimeout(_0x3c4db6['timer']);
            _0x3c4db6 = {
                'key': null,
                'timer': null
            };
            _0x443419(_0x595ffa(0x44d));
        } else {
            clearTimeout(_0x3c4db6[_0x595ffa(0x382)]);
            _0x3c4db6 = {
                'key': _0x7bfd1c,
                'timer': setTimeout(() => {
                    const _0x4fbbd9 = _0x595ffa;
                    _0x3c4db6 = {
                        'key': null,
                        'timer': null
                    };
                    _0x443419(_0x4fbbd9(0x3e9));
                }, 0x1f4)
            };
        }
    }, !![]);
    _0x49e190();
}());
function _0x3057() {
    const _0x5d3cdb = [
        'sprout',
        'ceil',
        'json',
        ')\x22><path\x20d=\x22M0-7C6-11\x2012-6\x2011\x201C10\x208\x205\x2010\x200\x2010S-10\x208-11\x201C-12-6-6-11\x200-7Z\x22\x20fill=\x22',
        '#c2a94e',
        '<circle\x20cx=\x226\x22\x20cy=\x22-0.5\x22\x20r=\x222.4\x22\x20fill=\x22#e8622c\x22/><circle\x20cx=\x226.8\x22\x20cy=\x22-1.2\x22\x20r=\x220.6\x22\x20fill=\x22#222\x22/></g></g>',
        '#6b5636',
        'message',
        'now',
        '\x22><stop\x20offset=\x220\x22\x20stop-color=\x22',
        'Click\x20to\x20toggle',
        'bottom\x20left',
        '🐰\x20Thỏ',
        '\x22/><path\x20',
        '\x22/><path\x20d=\x22M-6-4Q-8\x202-5\x207M6-4Q8\x202\x205\x207\x22\x20stroke=\x22#000\x22\x20stroke-width=\x220.6\x22\x20opacity=\x220.15\x22\x20fill=\x22none\x22/><ellipse\x20cx=\x22-4.5\x22\x20cy=\x22-2.5\x22\x20rx=\x222\x22\x20ry=\x223.2\x22\x20fill=\x22#fff\x22\x20opacity=\x220.6\x22\x20transform=\x22rotate(35\x20-4.5\x20-2.5)\x22/><path\x20d=\x22M0-6L-7-4L-3-8L-6-11L-1-9L0-13L2-9L7-11L4-8L8-4Z\x22\x20fill=\x22#3c7a22\x22/></g>',
        'KeyZ',
        '#f4c20d',
        'newValue',
        'opacity',
        '\x22\x20rx=\x224.5\x22\x20ry=\x222.8\x22\x20fill=\x22',
        'slice',
        '#c39a4c',
        'match',
        'duck',
        '</g></g></svg>',
        '.pet-jumper',
        '\x2062\x20',
        '#6e4a2c',
        '191916lDsEkq',
        '55px\x20sans-serif',
        'forEach',
        'items',
        '\x22\x20y=\x22',
        'M54\x20108Q51\x2088\x2054\x2064M53\x2090L40\x2078M54\x2080L68\x2068',
        'url(#fbark)',
        'name',
        'mervyn-shadow-host',
        '</div><div\x20class=\x22time-sub\x22>[',
        'c-5-3-4-8\x200-5c4-3\x205\x202\x200\x205Z\x22\x20fill=\x22#ff5c8a\x22/>',
        '<ellipse\x20cy=\x22',
        '10px',
        '_blank',
        '<ellipse\x20cx=\x22-1\x22\x20cy=\x22-6\x22\x20rx=\x225.5\x22\x20ry=\x227.5\x22\x20fill=\x22',
        '\x2054\x20',
        '01:30-09:30',
        '\x22/><stop\x20offset=\x221\x22\x20stop-color=\x22',
        ')\x22><path\x20d=\x22M0\x2013C-7\x209-12\x201-10-5C-8-10-3-9\x200-7C3-9\x208-10\x2010-5C12\x201\x207\x209\x200\x2013Z\x22\x20fill=\x22',
        '<path\x20',
        'toLocaleString',
        'href',
        'assignee',
        'q14-6\x2017\x2012',
        '3014060kCMkrk',
        'toString',
        'shadowRoot',
        '\x22\x20style=\x22transform-origin:',
        '</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        'src',
        'innerText',
        '<g\x20class=\x22pet-ball\x22><circle\x20cx=\x2215\x22\x20cy=\x22-3\x22\x20r=\x223\x22\x20fill=\x22#e03b30\x22/><path\x20d=\x22M12.5-4.5Q15-3\x2017.5-4.5\x22\x20stroke=\x22#fff\x22\x20stroke-width=\x220.8\x22\x20fill=\x22none\x22/></g>',
        'mr-db-panel',
        'getAttribute',
        '<ellipse\x20cx=\x22-2\x22\x20cy=\x22-8\x22\x20rx=\x221.7\x22\x20ry=\x226\x22\x20fill=\x22',
        '\x22\x20fill=\x22#2c6320\x22/>',
        '#cfeafd',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22settings-content\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Timeline\x20View:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-view\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22bar\x22>Progress\x20Bar\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22farm\x22>Farm\x20Game</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Cây\x20trồng\x20(Farm\x20Game):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-crop\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22sunflower\x22>🌻\x20Hướng\x20dương\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22rice\x22>🌾\x20Lúa</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22tomato\x22>🍅\x20Cà\x20chua</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22apple\x22>🍎\x20Táo</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22corn\x22>🌽\x20Ngô</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22strawberry\x22>🍓\x20Dâu\x20tây</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22banana\x22>🍌\x20Chuối</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22coffee\x22>☕\x20Cà\x20phê</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22sakura\x22>🌸\x20Hoa\x20anh\x20đào</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Chuyển\x20động\x20(Farm\x20Game):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-motion\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22off\x22>Tắt</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22gentle\x22>Nhẹ\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22lively\x22>Sinh\x20động</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Trò\x20vui\x20(tưới,\x20rung\x20cây,\x20bắt\x20sâu):</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-fun\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22on\x22>Bật\x20(Mặc\x20định)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22off\x22>Tắt</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Vật\x20nuôi:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-pet\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        ')\x22><circle\x20r=\x224\x22\x20fill=\x22',
        'metaKey',
        'length',
        'fields',
        'Loading...',
        '#7a6544',
        '#a86f00',
        'Quá\x20deadline\x20hơn\x201\x20ngày,\x20tàn',
        'timer',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22filter-title\x22>Lọc\x20theo\x20Deadline</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22green\x22\x20checked>\x20🟢\x20Còn\x20nhiều\x20thời\x20gian</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22yellow\x22\x20checked>\x20🟡\x20Còn\x201\x20-\x202\x20giờ</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22orange\x22\x20checked>\x20🟠\x20Còn\x2030\x20-\x2060\x20phút</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22filter-row\x22><input\x20type=\x22checkbox\x22\x20class=\x22filter-check\x22\x20data-tier=\x22red\x22\x20checked>\x20🔴\x20Dưới\x2030\x20phút\x20/\x20Quá\x20hạn</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22filter-actions\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20id=\x22filter-select-all\x22>Chọn\x20tất\x20cả</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20type=\x22button\x22\x20id=\x22filter-select-none\x22>Bỏ\x20chọn</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        '\x2048',
        'Cục\x20tác!',
        'left',
        'var(--text-primary)',
        '/jira/dashboards/23864',
        '#7c5030',
        '<path\x20transform=\x22rotate(',
        'M53\x2074Q40\x2068\x2030\x2052M55\x2070Q68\x2062\x2078\x2048M55\x2062Q52\x2044\x2054\x2028M36\x2060L24\x2062M72\x2055L86\x2056M54\x2044L44\x2032',
        '#b07c4c',
        '\x20|\x20QC2:\x20',
        '#e8cf8a',
        'track-2',
        'NFC',
        '\x20id=\x22',
        'backgroundColor',
        'tier',
        '/favicon.ico',
        '/browse/',
        '#8a8a34',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TARGET\x20GAP</div>',
        '☕\x20Cà\x20phê',
        'position',
        '#e8a80a',
        'opt-motion',
        '#ffe3ec',
        'pending',
        '/rest/api/3/myself',
        'scheduled\x20for\x20processing',
        '#6b5a3a',
        '#62601f',
        'default',
        '#9c8658',
        '<ellipse\x20class=\x22farm-fx\x20fx-rain\x22\x20style=\x22animation-delay:',
        'cssText',
        'log',
        '#ff85b2',
        '#2f9e8f',
        'keydown',
        '#FDE68A',
        '\x22\x20stroke-width=\x220.4\x22\x20transform=\x22rotate(30\x20-1\x20-6)\x22/><ellipse\x20cx=\x22-3\x22\x20cy=\x22-2.5\x22\x20rx=\x224\x22\x20ry=\x222.8\x22\x20fill=\x22',
        'm\x20remaining)',
        '<g\x20transform=\x22translate(',
        'documentElement',
        'M54\x20106Q',
        'position:\x20fixed;\x20bottom:\x2020px;\x20z-index:\x20999999;\x20transition:\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20left\x200.4s\x20ease,\x20right\x200.4s\x20ease;',
        'sin',
        '<circle\x20cx=\x22-2\x22\x20cy=\x22-4\x22\x20r=\x223\x22\x20fill=\x22',
        'stat-right',
        '#14532D',
        '#6f7a20',
        'datetime',
        'M0\x200Q2-24\x200-47M1-12l-9-7M1-12l9-7M1-23l-10-7M1-23l10-7M1-34l-7-6M1-34l7-6',
        'title',
        'petX',
        'JIRA_DOM_SCRAPED_TASKS',
        'active-val',
        '<g\x20class=\x22farm-truck\x22><rect\x20x=\x22112\x22\x20y=\x2228\x22\x20width=\x2226\x22\x20height=\x2213\x22\x20rx=\x221\x22\x20fill=\x22#c0392b\x22/><path\x20d=\x22M116\x2028q3-7\x207\x200q3-7\x208\x200Z\x22\x20fill=\x22#d2ad6b\x22/><path\x20d=\x22M138\x2031h8l5\x206v4h-13Z\x22\x20fill=\x22#2f6fdd\x22/><path\x20d=\x22M140\x2033h5l3\x204h-8Z\x22\x20fill=\x22#cfeafd\x22/><circle\x20cx=\x22119\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/><circle\x20cx=\x22144\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/></g>',
        'h\x20before\x20Deadline',
        'transition',
        '#5f4330',
        'M-2-3V0M3-3V0',
        '\x20106Q53\x20',
        'dark-mode',
        'opt-view',
        'wither',
        '<ellipse\x20cx=\x224.5\x22\x20cy=\x221\x22\x20rx=\x222.2\x22\x20ry=\x222.6\x22\x20fill=\x22#e8849a\x22/><circle\x20cx=\x224\x22\x20cy=\x220.4\x22\x20r=\x220.6\x22\x20fill=\x22#7a3040\x22/><circle\x20cx=\x225.2\x22\x20cy=\x221.8\x22\x20r=\x220.6\x22\x20fill=\x22#7a3040\x22/>',
        'Chín,\x20nộp\x20thôi!',
        '\x2053\x20',
        '#4a2c1a',
        'minDiff',
        '#c99a94',
        'createElementNS',
        '<circle\x20class=\x22farm-spark\x22\x20style=\x22animation-delay:-',
        '#8d8371',
        'link[rel*=\x27icon\x27]',
        'about:blank',
        '<svg\x20width=\x2213\x22\x20height=\x2213\x22\x20viewBox=\x220\x200\x2024\x2024\x22\x20fill=\x22none\x22\x20stroke=\x22currentColor\x22\x20stroke-width=\x222.6\x22\x20stroke-linecap=\x22round\x22><line\x20x1=\x224\x22\x20y1=\x226\x22\x20x2=\x2220\x22\x20y2=\x226\x22></line><line\x20x1=\x227\x22\x20y1=\x2212\x22\x20x2=\x2217\x22\x20y2=\x2212\x22></line><line\x20x1=\x2210\x22\x20y1=\x2218\x22\x20x2=\x2214\x22\x20y2=\x2218\x22></line></svg>',
        'url(#',
        '12h\x20->\x200h\x20before\x20Deadline',
        'url',
        '#f2b50c',
        'accent',
        '<g\x20class=\x22farm-cheer\x22\x20style=\x22animation-delay:-',
        'roach',
        '1928796xlzSKR',
        'none',
        'data',
        'mr-farm',
        '🍓\x20Dâu\x20tây',
        'url(#fpet)',
        'farm-sway',
        'Timeline\x20(Always\x20Expanded)',
        'farm-fun',
        '#4a78c2',
        'exclamation',
        's\x22>',
        '%;\x20background:',
        'M63\x20109L64\x2020',
        'flex',
        'opt-fun',
        'btn-settings',
        'click',
        '\x22\x20r=\x221.8\x22\x20fill=\x22#e8890c\x22/>',
        '<ellipse\x20cx=\x224\x22\x20cy=\x221.5\x22\x20rx=\x22',
        'parse',
        'mr-marker-target',
        '🟢\x20Jira\x20Tool\x20Pro:\x20Authenticated\x20high\x20privilege\x20for\x20',
        'url(#for)',
        'addEventListener',
        'chicken',
        'box',
        '🌽\x20Ngô',
        '#fff4f8',
        'test',
        'sit',
        '<path\x20d=\x22M0\x2018C-12\x2010-11-4-7-10C-6\x202-3\x209\x200\x2018ZM0\x2018C12\x2010\x2011-4\x207-10C6\x202\x203\x209\x200\x2018Z\x22\x20fill=\x22',
        'customfield_15682',
        '<circle\x20cx=\x22',
        'theme-liquid',
        '-3l-2\x203M',
        'Settings\x20synced\x20to\x20Cloud!',
        'q-6-1-4-9',
        '🔴\x20Jira\x20Tool\x20Pro:\x20Access\x20DENIED.\x20You\x20are\x20not\x20in\x20the\x20Editor\x20(E)\x20group.',
        'mr_farm_fun',
        'rabbit',
        ')\x22><path\x20d=\x22M0-7C4-11\x2011-8\x2011\x200C11\x207\x206\x2012\x202\x2010Q0\x209-2\x2010C-6\x2012-11\x207-11\x200C-11-8-4-11\x200-7Z\x22\x20fill=\x22url(#fred)\x22/><path\x20d=\x22M0-7Q0-11\x204-14\x22\x20stroke=\x22#5a3418\x22\x20stroke-width=\x221.8\x22\x20fill=\x22none\x22/><path\x20d=\x22M2-11Q7-17\x2012-13Q7-9\x202-11Z\x22\x20fill=\x22url(#fl)\x22/><ellipse\x20cx=\x22-5\x22\x20cy=\x22-3\x22\x20rx=\x222\x22\x20ry=\x223.5\x22\x20fill=\x22#fff\x22\x20opacity=\x220.55\x22\x20transform=\x22rotate(30\x20-5\x20-3)\x22/></g>',
        'Europe/Oslo',
        '#d4e59a',
        'created',
        'summary',
        's\x20linear',
        'en-GB',
        '#80662e',
        'ripe',
        '#filter-select-none',
        'q-4-16\x202-30q6\x2014\x202\x2030Z\x22\x20fill=\x22#b6e05a\x22\x20stroke=\x22#4a7a1c\x22\x20stroke-width=\x220.7\x22/>',
        '🎯\x20DIRECT\x20DOM\x20RADAR',
        '<path\x20d=\x22M5-17L15-2\x22\x20stroke=\x22#7a4a2b\x22\x20stroke-width=\x221.8\x22/><path\x20d=\x22M15-2l-5\x202\x201-4Z\x22\x20fill=\x22#6c757d\x22/></g>',
        'M2\x204l0\x203',
        '\x22\x20r=\x221.2\x22\x20fill=\x22#fff\x22/>',
        '113JRZcnF',
        'PUT',
        '<g\x20transform=\x22translate(54\x20',
        '\x22\x20ry=\x22',
        'mr-oslo-clock',
        '\x22\x20r=\x220.9\x22\x20fill=\x22#222\x22/>',
        '<path\x20d=\x22M41\x20110Q51\x20104\x2049\x2092Q52\x2078\x2047\x2062L54\x2070L55\x2054L58\x2070L66\x2060Q58\x2080\x2060\x2092Q58\x20104\x2068\x20110Q60\x20108\x2055\x20111Q50\x20107\x2041\x20110Z\x22\x20fill=\x22url(#fbark)\x22/>',
        'span',
        'opt-theme',
        'var(--bg-box)',
        '\x22\x20r=\x220.9\x22\x20fill=\x22#f7f3d0\x22/>',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20gap:\x206px;\x20margin-top:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-save-cfg\x22\x20id=\x22btn-save-farm\x22\x20style=\x22flex:\x201;\x22>Save</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-cancel-cfg\x22\x20id=\x22btn-cancel-farm\x22\x20style=\x22flex:\x201;\x22>Cancel</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'KeyU',
        '#7cb83a',
        ')\x22\x20d=\x22M0\x200C3-9\x2014-12\x2017-7L20-6L18-3L22\x200L18\x203L20\x206L17\x207C14\x2012\x203\x209\x200\x200Z\x22\x20fill=\x22url(#',
        'M54\x20107V90',
        '\x22\x20fill=\x22',
        ';\x22>',
        '300uychxM',
        'young',
        '\x20[Dashboard]\x20',
        'Q52\x2040\x2070\x20',
        'btn-save-cfg',
        'join',
        'mr-marker-red',
        '<ellipse\x20cx=\x22',
        '#d9a93e',
        'btn-minimize',
        '#7a3a24',
        '<option\x20value=\x22',
        'beforeend',
        'bug-wrap',
        'height',
        'sunflower',
        'wilt',
        '#6d5833',
        'width',
        'stopPropagation',
        'filter-popup',
        'var(--box-color)',
        'dead',
        '#4c9a2a',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        '#dbb8b0',
        'M54\x20107Q55\x2092\x2056\x2082',
        'crack',
        'minute',
        'U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery',
        'mr-settings-content',
        'url(#fw)',
        '<circle\x20r=\x2214\x22\x20fill=\x22',
        '\x22\x20transform=\x22rotate(',
        'lively',
        'mr-fill-2',
        'pct',
        'q14-4\x2015\x2014V',
        's\x22\x20cx=\x22',
        '#5a2d14',
        '#fff07a',
        'error',
        'Wi-\x20Nguyen\x20Huynh\x20Kim\x20Ngan',
        'dblclick',
        '#713F12',
        'M54\x20108Q50\x2066\x2062\x2054Q76\x2046\x2078\x2066',
        'l2\x209\x202-6\x202\x206\x202-9Z\x22\x20fill=\x22#3c7a22\x22/>',
        '#a5d64a',
        '🪳\x20Gián',
        'setAttribute',
        '.pet-zz',
        'preventDefault',
        'fbark',
        '</div>',
        '#d99a52',
        'toUpperCase',
        'Task:\x20',
        '#ffc21a',
        'svg',
        '\x22\x20rx=\x227.5\x22\x20ry=\x225.5\x22\x20fill=\x22',
        '#0C66E4',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-empty\x22\x20style=\x22text-align:\x20left;\x20padding:\x2016px\x2012px;\x20font-size:\x2011px;\x20line-height:\x201.6;\x20color:\x20var(--text-primary);\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<b\x20style=\x22color:#22A06B\x22>🟢\x20SCANNING\x20DOM...</b><br><br>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Đang\x20đọc\x20trực\x20tiếp\x20dữ\x20liệu\x20từ\x20bảng.<br>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20Hãy\x20chắc\x20chắn\x20bảng\x20của\x20bạn\x20đã\x20tải\x20xong!\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        '#8f7636',
        '#e03b30',
        'statuscategorychangedate',
        'settings-popup',
        '#f7a8b8',
        'map',
        'walk',
        'in\x20progress',
        '#f4b400',
        '\x0aPhím\x20tắt:\x20Alt+',
        '#6f6c22',
        'insertAdjacentHTML',
        '\x22\x20r=\x221.8\x22\x20fill=\x22#d9ef7a\x22\x20stroke=\x22#6a8a1c\x22\x20stroke-width=\x220.5\x22/>',
        'customfield_10701',
        '#8a5426',
        'Cây\x20con',
        ')\x20scale(',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22db-time-val\x22>',
        'contains',
        'grow',
        '#8d7b4a',
        '#4e3a1a',
        'toDateString',
        '💧\x20',
        'target',
        '#b9aeb0',
        '\x22\x20ry=\x221.2\x22\x20fill=\x22',
        'M52\x20106L50\x2092L74\x20104',
        '#5aad3a',
        'write',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-garden\x22>',
        'apple',
        'visibilitychange',
        'fun',
        'url(#fd)',
        'url(#fgr)',
        'cos',
        'fpet',
        'customfield_11300',
        '#d9730d',
        '<path\x20d=\x22M3-1l4\x201.5-4\x201.5Z\x22\x20fill=\x22#e8890c\x22/>',
        'Lọc\x20theo\x20Deadline',
        'petTimer',
        'farm-walk',
        '\x2076\x20',
        'light',
        '<path\x20d=\x22M7-14h7v7H7ZM14-11l6-3\x22\x20fill=\x22#5b8def\x22\x20stroke=\x22#2f5fb3\x22\x20stroke-width=\x221.2\x22/>',
        'font',
        'random',
        'altKey',
        'action-zone',
        '<path\x20d=\x22M0-6L-9-9L-3-10L0-15L3-10L9-9Z\x22\x20fill=\x22#3c7a22\x22/></g>',
        '#7a3424',
        '<circle\x20class=\x22farm-dirt\x22\x20style=\x22animation-delay:-',
        '\x20107Q',
        '#fff',
        '#a58b3a',
        'from',
        'Overdue\x20',
        '\x22\x20stroke-width=\x220.6\x22/>',
        '<path\x20d=\x22M54\x20',
        ']</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-assignee\x22>',
        '\x22\x20stroke=\x22',
        'Minimize\x20/\x20Expand',
        '\x22\x20r=\x222\x22\x20fill=\x22#b4e03a\x22\x20stroke=\x22#4a7a1c\x22\x20stroke-width=\x220.5\x22/>',
        'mr-timer',
        '<path\x20d=\x22M-3-2l1-6\x203\x204ZM1-4l3-4\x201\x206Z\x22\x20fill=\x22',
        ')\x22\x20stroke=\x22#2c4f1c\x22\x20stroke-width=\x220.7\x22/>',
        'q-5-1-5-7',
        'q-5\x200-4-3t-1-2',
        'every',
        '\x22\x20y=\x2222\x22\x20font-size=\x229\x22\x20font-weight=\x22800\x22\x20fill=\x22#6b778c\x22>z\x20z</text>',
        '#5f8f35',
        'Còn\x201\x20-\x202\x20giờ',
        'toFixed',
        '#4a6a18',
        'pathname',
        'push',
        'jiraToolProSettings',
        'mr-marker-yellow',
        'q4-12\x2014-8',
        'remove',
        '<br>Thank\x20you!',
        'min',
        '\x22\x20stroke-width=\x220.4\x22\x20transform=\x22rotate(',
        'data-color-mode',
        'getBoundingClientRect',
        'http://www.w3.org/2000/svg',
        '#ff9fba',
        'mr-farm-popup',
        'quality\x20control\x202',
        'minimized',
        'rel',
        'dog',
        '#7c0f0a',
        'M54\x20108Q50\x2090\x2054\x2066M53\x2090L40\x2076M54\x2080L68\x2066',
        '.panel',
        '\x22\x20stroke-width=\x220.5\x22/>',
        'Beee!',
        'getContext',
        'M54\x20108C46\x20',
        'yellow',
        '#4c8f2a',
        'position:\x20absolute;\x20bottom:\x20-30px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20background:\x20var(--btn-slack-bg);\x20color:\x20var(--btn-slack-text);\x20font-size:\x2010px;\x20padding:\x204px\x208px;\x20border-radius:\x204px;\x20opacity:\x200;\x20transition:\x20all\x200.3s;\x20white-space:\x20nowrap;\x20pointer-events:\x20none;\x20z-index:\x2010;',
        'button',
        '#3a240a',
        'Unassigned',
        'matchMedia',
        '#ff9b4a',
        'image/png',
        '🐐\x20Dê',
        '\x22\x20opacity=\x220.45\x22/>',
        '#aaa844',
        '\x20107l-1-10',
        '</g>',
        '/rest/api/3/user/properties/jiratool_settings?accountId=',
        'Closed',
        '</text>',
        'style',
        'abs',
        '\x22\x20cy=\x228\x22\x20rx=\x222.5\x22\x20ry=\x221.5\x22\x20fill=\x22#a58b3a\x22/>',
        'value',
        '#7a3a2a',
        '#9a6a00',
        '\x20-1q3\x203\x206\x206',
        'circle',
        ')\x22>',
        'Nụ\x20lớn',
        '\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-water\x22\x20style=\x22width:',
        'm\x20remaining</b>)',
        '\x22/><circle\x20r=\x229\x22\x20fill=\x22',
        'farm-shake',
        'M3-7V0M6-7V0',
        's\x22\x20',
        '#c93b6e',
        'iridescent',
        'type',
        'diffMins',
        '\x2034)\x20scale(0.26)\x20translate(-54\x20-112)\x22>',
        'hidden',
        '<g\x20class=\x22farm-hoe\x22>',
        '🐛\x20+1\x20(',
        '<rect\x20x=\x22-13\x22\x20y=\x22-19\x22\x20width=\x2227\x22\x20height=\x2220\x22\x20fill=\x22transparent\x22/></g></g></g></g></g><text\x20class=\x22pet-zz\x20farm-spark\x22\x20y=\x2231\x22\x20font-size=\x227\x22\x20font-weight=\x22800\x22\x20fill=\x22#6b778c\x22\x20style=\x22display:none\x22>z\x20z</text>',
        'fgr',
        'Display\x20Settings',
        '🍎\x20Táo',
        'Vươn\x20cao',
        'fsoil',
        'iframe',
        '<path\x20d=\x22',
        '\x22\x20cy=\x2243\x22\x20r=\x221.3\x22\x20fill=\x22#7a4a2b\x22/>',
        '%\x22>',
        '</option>',
        'Opening\x20folder...',
        '#ffb3cf',
        '#FFFFFF',
        'code',
        'coffee',
        'Sát\x20deadline,\x20héo\x20nặng',
        'Ra\x20thêm\x20lá',
        'mr-fill-1',
        'Chíp!',
        'tall',
        '.progress-container',
        '\x20=\x20chuột\x20phải',
        '<path\x20class=\x22pet-leg\x22\x20style=\x22animation-delay:-',
        'M52\x20104Q54\x2090\x2052\x2076M57\x20100Q55\x2090\x2057\x2080',
        '16:00-00:30',
        '#ff8fa3',
        'M-1-4q-2-6-6-6M2-4q0-6-3-8',
        '#6a2c1e',
        '_lvl',
        '#7d663c',
        '#a39a45',
        'includes',
        'day',
        'entries',
        '\x20-10\x20',
        'postMessage',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-empty\x22\x20style=\x22text-align:\x20left;\x20padding:\x2016px\x2012px;\x20font-size:\x2011px;\x20line-height:\x201.6;\x20color:\x20var(--text-primary);\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20🔍\x20Không\x20có\x20task\x20nào\x20khớp\x20bộ\x20lọc\x20hiện\x20tại.\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>',
        'shortcut\x20icon',
        '\x2045q-2-8\x203-9l-1-3h5l-1\x203q5\x201\x203\x209Z\x22\x20fill=\x22#d2ad6b\x22\x20stroke=\x22#8a5426\x22\x20stroke-width=\x220.7\x22/>',
        '09:30-17:00',
        'scheduled',
        '#4f8a2c',
        'split',
        'Jira\x20Tool\x20Pro\x20-\x20API\x20Fetch\x20Error:',
        'customfield_10800',
        '#22C55E',
        '<circle\x20cx=\x2277\x22\x20cy=\x22105\x22\x20r=\x226\x22\x20fill=\x22#4a3520\x22/>',
        'M2-13L8-14',
        'play',
        '\x200)\x20scale(-1\x201)\x22>',
        'M52\x2074Q60\x2071\x2066\x2074M52\x2046Q60\x2043\x2066\x2046',
        '#7fbf3f',
        '#1F3B2C',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-info\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22farm-target\x22\x20title=\x22Target\x22\x20style=\x22left:',
        '\x22\x20stroke-width=\x220.8\x22/>',
        '<circle\x20class=\x22farm-drop\x22\x20style=\x22animation-delay:-',
        '#c9d86a',
        'stat-left',
        '#DE350B',
        'toDataURL',
        'mr-filter-btn',
        '<g\x20class=\x22fx-root\x22></g>',
        'pose',
        '#8a5a48',
        '#c0281c',
        'mr-settings-popup',
        ')\x22><path\x20d=\x22M0\x200C4-8\x2014-8\x2021\x200C14\x208\x204\x208\x200\x200Z\x22\x20fill=\x22url(#',
        '#EAB308',
        'fillText',
        '\x22\x20stroke-width=\x220.6\x22\x20transform=\x22rotate(-20\x20-2\x20-4)\x22/><ellipse\x20cx=\x221.5\x22\x20cy=\x22-8\x22\x20rx=\x221.7\x22\x20ry=\x226\x22\x20fill=\x22',
        '\x20109Z\x22\x20fill=\x22',
        'querySelector',
        '<path\x20d=\x22M-3-13L-8-17L-9-24M3-13L8-17L9-24\x22\x20stroke=\x22#f1c29b\x22\x20stroke-width=\x222.2\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22/>',
        '\x22\x20r=\x220.8\x22\x20fill=\x22#fff\x22/>',
        '22105pcqpxZ',
        '<text\x20class=\x22farm-spark\x22\x20x=\x22',
        'Click\x20to\x20Toggle\x20Timeline\x20(Auto-close\x207s)',
        'customfield_10602',
        'bloom',
        'UTC',
        'display',
        '#5c3a26',
        '<path\x20d=\x22M0\x2040Q40\x2036\x2080\x2040T154\x2039V46H0Z\x22\x20fill=\x22#8fbf4d\x22/>',
        'view',
        '<div\x20class=\x22db-group',
        'month',
        '20px',
        'M2-13L8-12',
        '#a8826a',
        '.summary',
        'same-origin',
        'btn-cancel-farm',
        'q-18-10-10-28q0\x2018\x2010\x2028q10-10\x2010-28q8\x2018-10\x2028Z\x22\x20fill=\x22#7fbf3f\x22/>',
        'classList',
        '\x22/><stop\x20offset=\x220.55\x22\x20stop-color=\x22',
        'getEntries',
        'writeText',
        'Copied\x20path!',
        '#8d6f30',
        '\x22\x20stroke=\x22#6e120a\x22\x20stroke-width=\x220.4\x22/><circle\x20cx=\x22',
        'KeyS',
        'startsWith',
        '#FFEDD5',
        '#FEE2E2',
        'Copied\x20Simple\x20Slack!',
        '#c9973c',
        'stage',
        'theme',
        'opt-pos',
        '#8993a4',
        'mr-shift-fill',
        'hour',
        '#1D7AFC',
        'Q55\x20',
        '\x22\x20r=\x22',
        '\x0aOP:\x20',
        'progress-container',
        '🍌\x20Chuối',
        'round',
        'farm-drive',
        'fred',
        'tomato',
        'div',
        'appendChild',
        '#9a3d06',
        'PerformanceObserver',
        'url(#fl)',
        '\x20-1q3-3\x206-7M',
        'bar',
        'orange',
        'alwaysExpand',
        'setItem',
        '#fff0f5',
        'getTime',
        'then',
        '</a>,\x20',
        ';\x20--box-color:\x20',
        'userAgent',
        'Gâu!',
        '#3c7a22',
        'seed',
        'keys',
        'mr-db-list',
        '#ffc1d8',
        'text',
        'pig',
        'class',
        '<circle\x20cx=\x22141\x22\x20cy=\x228\x22\x20r=\x224\x22\x20fill=\x22#f4f1d0\x22/><circle\x20cx=\x22139\x22\x20cy=\x227\x22\x20r=\x223.5\x22\x20fill=\x22',
        'linearGradient',
        '#a9a52e',
        '.farm-plant',
        'get',
        '<g\x20transform=\x22translate(0\x2045)\x22><g\x20class=\x22pet-move\x22\x20style=\x22transform:translateX(120px)\x22><g\x20class=\x22pet-turn\x22><g\x20class=\x22pet-jumper\x22><g\x20class=\x22pet-body\x22\x20transform=\x22scale(0.75)\x22>',
        '.fx-root',
        'var(--box-bg)',
        'q3\x2014-1\x2030',
        'head',
        'M54\x20',
        '#d92b1c',
        'farm-pop',
        '70BTcsro',
        '\x0aDL:\x20',
        '#ad8a45',
        '#4f9a2c',
        '\x2090Q',
        '\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/>',
        '\x22\x20stroke=\x22#6f7a20\x22\x20stroke-width=\x222.5\x22\x20fill=\x22none\x22/>',
        '#8fc93a',
        'checked',
        '#9a8a3a',
        '#9d9a37',
        '#b4b4bd',
        'M54\x20107Q60\x2096\x2066\x2091',
        'text/html',
        '<path\x20class=\x22pet-tail\x22\x20',
        '-3l2\x203',
        'getElementById',
        '.gap-val',
        '🐭\x20Chuột',
        '#d2cc63',
        '🐔\x20Gà',
        '#6e5a3c',
        'strawberry',
        'l-3-4',
        'done',
        '#8a4a20',
        'banana',
        '\x20(nhấn\x202\x20lần\x20=\x20double-click)',
        'auto',
        '#6cc04a',
        '#ffd93d',
        '\x22\x20fill=\x22#fff\x22\x20opacity=\x220.7\x22/>',
        '<g\x20class=\x22farm-plant\x22\x20data-x=\x22',
        '#5a3a24',
        '\x22\x20r=\x222.6\x22\x20fill=\x22#fff\x22\x20stroke=\x22',
        'l1\x202\x202\x201-2\x201-1\x202-1-2-2-1\x202-1Z\x22\x20fill=\x22#fff3a0\x22/>',
        '.customfield_10701\x20time',
        '#ffd83a',
        'bottom',
        '#cdb158',
        '#8d7446',
        'theme-iridescent',
        '\x22\x20stroke-width=\x22',
        '#d6457a',
        '#8a6a30',
        'M38\x2068Q34\x2056\x2036\x2042M72\x2064Q74\x2052\x2070\x2036M30\x2061L16\x2062M80\x2058L94\x2062M52\x2042L40\x2030M52\x2036L64\x2022',
        '<ellipse\x20cx=\x224\x22\x20cy=\x221.5\x22\x20rx=\x222\x22\x20ry=\x221.6\x22\x20fill=\x22',
        '361200WzBVNg',
        '\x22\x20stroke=\x22#2c4f1c\x22\x20stroke-width=\x220.6\x22/><path\x20d=\x22M0\x200Q16-3\x2031-3',
        'quality\x20control',
        '#6e4a08',
        ')\x20translate(-54\x20-108)\x22><g\x20class=\x22',
        'icon',
        ')\x20rotate(',
        '.farm-garden',
        '<path\x20d=\x22M5-14q-1-6\x205-6t5\x206Z\x22\x20fill=\x22#d2ad6b\x22/></g>',
        'bird',
        '<ellipse\x20cx=\x22-2.5\x22\x20cy=\x220\x22\x20rx=\x221.8\x22\x20ry=\x223.6\x22\x20fill=\x22',
        'application/json',
        'track-1',
        '\x22/><circle\x20cy=\x22-19\x22\x20r=\x223.5\x22\x20fill=\x22#f1c29b\x22/><path\x20d=\x22M-7-20L0-26L7-20Z\x22\x20fill=\x22#e8cf86\x22\x20stroke=\x22#a8873c\x22\x20stroke-width=\x220.6\x22/>',
        'box\x20box-gap',
        'block',
        '</defs>',
        'motion',
        '\x2044)\x20scale(0.7)\x22\x20d=\x22M-2\x200l1-3\x201\x202\x201-3\x201\x203\x201-2\x201\x203Z\x22\x20fill=\x22#6fa23a\x22/>',
        'ctrlKey',
        '<g\x20class=\x22pose-walk\x22>',
        'nextBug',
        'Meo!',
        'dark',
        'translateX(',
        '<br>•\x20Deadline:\x20',
        'sqrt',
        '00:30-08:30',
        '.pet-move',
        '#8cbf3a',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22settings-content\x22\x20id=\x22mr-settings-content\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Theme\x20UI:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-theme\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22default\x22>Solid\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22iridescent\x22>Iridescent\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22liquid\x22>Apple\x20Liquid\x20Glass</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Tool\x20Position:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-pos\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22right\x22>Right\x20(Default)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x22left\x22>Left</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20class=\x22setting-title\x22>Scale:</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<select\x20id=\x22opt-scale\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x220.9\x22>Small\x20(90%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221\x22>Default\x20(100%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<option\x20value=\x221.2\x22>Large\x20(120%)</option>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</select>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22margin-top:\x202px;\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x206px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<input\x20type=\x22checkbox\x22\x20id=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20width:\x2012px;\x20height:\x2012px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<label\x20for=\x22opt-expand\x22\x20style=\x22margin:\x200;\x20cursor:\x20pointer;\x20display:\x20inline;\x20text-transform:\x20none;\x20font-weight:\x20600;\x20font-size:\x2010.5px;\x20color:\x20var(--text-primary);\x22>Always\x20expand\x20timeline</label>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20style=\x22display:flex;\x20gap:\x206px;\x20margin-top:\x204px;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-save-cfg\x22\x20id=\x22btn-save-cfg\x22\x20style=\x22flex:\x201;\x22>Save</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<button\x20class=\x22btn-cancel-cfg\x22\x20id=\x22btn-cancel-cfg\x22\x20style=\x22flex:\x201;\x22>Cancel</button>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'scale',
        '#ffd414',
        '<path\x20d=\x22M45\x2032Q54\x2012\x2063\x2032Q54\x2026\x2045\x2032Z\x22\x20fill=\x22#ffc21a\x22/>',
        '#8a3a26',
        '#2b3a67',
        'Nảy\x20mầm',
        'btn-filter-active',
        '#a58a3c',
        '.pet-turn',
        '<path\x20d=\x22M-6\x20',
        '#86EFAC',
        'Đang\x20chờ\x20dữ\x20liệu',
        '#4a7a1c',
        'water',
        '#25648f',
        'closest',
        '<rect\x20x=\x2298\x22\x20y=\x2232\x22\x20width=\x2238\x22\x20height=\x229\x22\x20rx=\x221\x22\x20fill=\x22#c0392b\x22/><path\x20d=\x22M98\x2029h-9l-7\x207v5h16Z\x22\x20fill=\x22#2f6fdd\x22/><path\x20d=\x22M96\x2031h-6l-4\x205h10Z\x22\x20fill=\x22#cfeafd\x22/><circle\x20cx=\x2290\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/><circle\x20cx=\x22127\x22\x20cy=\x2242\x22\x20r=\x223.5\x22\x20fill=\x22#222\x22/></g>',
        '</g><g\x20class=\x22pose-sleep\x22>',
        'mouse',
        'mr-shift-text',
        '#7C2D12',
        '<g\x20transform=\x22translate(154\x2045)\x20scale(0.65)\x20translate(-154\x20-45)\x22><g\x20class=\x22',
        '#EF4444',
        'string',
        '#8f9436',
        '#e8890c',
        '#5a3214',
        '(prefers-color-scheme:\x20dark)',
        '#ffd43b',
        'observe',
        '#4aa3df',
        '#9c7b34',
        '\x22\x20stroke-width=\x220.4\x22\x20',
        '\x22/>',
        '.btn-tool[data-key=\x22',
        '\x22\x20stroke-width=\x220.4\x22/>',
        '🐱\x20Mèo',
        'square',
        '🦆\x20Vịt',
        'description',
        'clipboard',
        '#b51f52',
        'text/plain',
        'emoji',
        'toLocaleTimeString',
        'color',
        'toLowerCase',
        'xo-editing',
        'rotate(0\x2054\x2030)',
        '%\x22></div>',
        'operator',
        'en-US',
        'open',
        '<text\x20class=\x22farm-fx\x20fx-rise\x22\x20x=\x22',
        '#FDBA74',
        '🍅\x20Cà\x20chua',
        '#765640',
        'harvest',
        'max',
        '\x22/><ellipse\x20cx=\x22-1\x22\x20cy=\x22',
        'accountId',
        '#d9b25a',
        '#6b6a25',
        'mr-folder-iframe',
        '#FEF9C3',
        '#77777f',
        'Z:\x5c01.Ursin\x20Photo',
        'Jira\x20Tool\x20Pro\x20-\x20Auth\x20Error:',
        'M54\x20109V',
        'harvestLate',
        'concat',
        '[data-testid=\x22issue.views.issue-base.foundation.status.status-field-wrapper\x22]\x20button,\x20[data-testid*=\x22status-button\x22],\x20#status-val',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20',
        'radialGradient',
        '#6a5024',
        '\x20107Z\x22\x20fill=\x22',
        'q2-1\x204\x202q2-3\x204-2\x22\x20stroke=\x22#3b3f5c\x22\x20stroke-width=\x220.9\x22\x20fill=\x22none\x22\x20stroke-linecap=\x22round\x22/></g>',
        '\x22\x20font-size=\x227\x22\x20font-weight=\x22800\x22\x20fill=\x22#5c3b1e\x22\x20text-anchor=\x22middle\x22>',
        '/><circle\x20cx=\x228\x22\x20cy=\x22-4.5\x22\x20r=\x222.8\x22\x20fill=\x22',
        'off',
        '\x22/><g\x20class=\x22farm-cloud\x22\x20fill=\x22#fff\x22\x20opacity=\x220.85\x22><ellipse\x20cx=\x2230\x22\x20cy=\x228\x22\x20rx=\x228\x22\x20ry=\x223\x22/><ellipse\x20cx=\x2234\x22\x20cy=\x226\x22\x20rx=\x224.5\x22\x20ry=\x223\x22/></g>',
        '#3f2614',
        'Settings\x20saved\x20(Local\x20Only).',
        '0\x200\x20154\x2046',
        '<div\x20class=\x22farm-flag\x22\x20style=\x22left:',
        'tr.issuerow',
        '<defs>',
        '\x0aThank\x20you!',
        '2-digit',
        'reset',
        'Left-Click:\x20Open\x20Full\x20|\x20Right-Click:\x20Open\x20Client\x20Tag',
        '#ffffff',
        '#filter-select-all',
        'oslo-clock',
        '/><ellipse\x20cx=\x22-4\x22\x20cy=\x22-1\x22\x20rx=\x223\x22\x20ry=\x221.3\x22\x20fill=\x22',
        'M54\x20107Q',
        '#22A06B',
        'seedling',
        '<ellipse\x20cy=\x22-4\x22\x20rx=\x228\x22\x20ry=\x223.6\x22\x20fill=\x22',
        'stringify',
        'resource',
        'opt-scale',
        '<ellipse\x20class=\x22farm-fall\x22\x20style=\x22animation-delay:-',
        'mr_notify_',
        '#9d7a5c',
        'status',
        '#b58458',
        '\x22\x20rx=\x221.9\x22\x20ry=\x223.6\x22\x20fill=\x22',
        'sakura',
        '<g\x20class=\x22pose-walk\x22\x20transform=\x22scale(0.85)\x22>',
        '\x2030)\x22><circle\x20r=\x227\x22\x20fill=\x22transparent\x22/><g\x20class=\x22farm-fx\x20fx-wiggle\x22>',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22farm-land\x22\x20title=\x22',
        'storage',
        'lbl-target',
        '-15\x20',
        '#fff3c0',
        'gentle',
        '--box-bg',
        'getItem',
        'farm-view',
        'h\x20->\x20',
        'sleep',
        'some',
        '#ffd6e5',
        ')\x20translate(-54\x20-72)\x22>',
        '#d2a52a',
        '\x20db-group-framed',
        'px)',
        ')\x22\x20d=\x22M-6\x200Q0-6\x206\x200Q0\x206-6\x200Z\x22\x20fill=\x22',
        'opt-crop',
        'tasks',
        '<path\x20d=\x22M24\x2084H84L76\x20112H32Z\x22\x20fill=\x22#b97a3d\x22/><path\x20d=\x22M27\x2094H81M30\x20103H78\x22\x20stroke=\x22#8a5426\x22\x20stroke-width=\x223\x22\x20fill=\x22none\x22/><rect\x20x=\x2221\x22\x20y=\x2280\x22\x20width=\x2266\x22\x20height=\x228\x22\x20rx=\x224\x22\x20fill=\x22#8a5426\x22/>',
        'trim',
        '#ffd27a',
        'API\x20fetch\x20failed:\x20',
        'floor',
        '<path\x20d=\x22M44\x20107L47\x2094L52\x2098L57\x2092L64\x20107Z\x22\x20fill=\x22#8a5a33\x22/>',
        '\x22\x20stroke=\x22#d3e8a0\x22\x20stroke-width=\x220.7\x22\x20opacity=\x220.7\x22\x20fill=\x22none\x22/></g>',
        'formatToParts',
        'right',
        'zoomed',
        'green',
        '#6e4630',
        'childElementCount',
        '\x22\x20r=\x221.1\x22\x20fill=\x22#3b9dff\x22/>',
        'sort',
        'Mới\x20gieo',
        '#c9903a',
        '#FFC400',
        '#222',
        'crop',
        'Hạt\x20nứt',
        'pet',
        '<path\x20d=\x22M',
        '\x2056\x20',
        'N/A',
        'tag',
        'key',
        '--box-color',
        'Thu\x20hoạch\x20hơi\x20trễ',
        'mr-marker-deadline',
        '#a0522d',
        'add',
        'set',
        'Chít!',
        'dataset',
        '#8f8f99',
        'Cạp\x20cạp!',
        '\x200\x20',
        '\x2045)\x22><path\x20d=\x22M-2-7L-4\x200M2-7L4\x200\x22\x20stroke=\x22#3b3f5c\x22\x20stroke-width=\x222.4\x22\x20stroke-linecap=\x22round\x22/><rect\x20x=\x22-4\x22\x20y=\x22-16\x22\x20width=\x228\x22\x20height=\x2210\x22\x20rx=\x223\x22\x20fill=\x22',
        'opt-pet',
        '</span>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22farm-deadline\x22\x20title=\x22Deadline\x22>',
        'Bay\x20nè!',
        '#DCFCE7',
        'url(#fred)',
        'lbl-deadline',
        'btn-save-farm',
        '#f2cc55',
        'det-deadline',
        'rgba(34,\x20160,\x20107,\x200.5)',
        '#d09236',
        '#8a6a52',
        '<path\x20transform=\x22translate(',
        '#3f2416',
        'bud',
        'warn',
        '/rest/api/2/issue/',
        'canvas',
        'Jira\x20Tool\x20Pro\x20Loop\x20Error:',
        'goat',
        'querySelectorAll',
        'red',
        'date',
        'budbig',
        '#ffe27a',
        '<circle\x20cx=\x229\x22\x20cy=\x22-5\x22\x20r=\x220.7\x22\x20fill=\x22#fff\x22/>',
        '08:30-16:00',
        'Còn\x2030\x20-\x2060\x20phút',
        'heart',
        'innerHTML',
        '848871mzVosD',
        '#b5cf5a',
        '<g\x20class=\x22farm-bug\x22\x20transform=\x22translate(',
        '#3f2a18',
        ';\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20',
        '\x20109Q',
        'shiftKey',
        '#b39b45',
        '<g\x20class=\x22farm-truck\x22>',
        ']\x20⏱\x20',
        '#998538',
        '<g\x20class=\x22farm-fx\x20fx-cloud\x22><g\x20fill=\x22#8fa9c4\x22><ellipse\x20cx=\x220\x22\x20cy=\x229\x22\x20rx=\x2215\x22\x20ry=\x224.5\x22/><ellipse\x20cx=\x22-5\x22\x20cy=\x226\x22\x20rx=\x227\x22\x20ry=\x224.5\x22/><ellipse\x20cx=\x225\x22\x20cy=\x226.5\x22\x20rx=\x226\x22\x20ry=\x224\x22/></g>',
        'busy',
        ')\x22\x20stroke=\x22#2c4f1c\x22\x20stroke-width=\x220.6\x22/>',
        '🌻\x20Hướng\x20dương',
        '<ellipse\x20class=\x22farm-fx\x20fx-drop\x22\x20style=\x22animation-delay:',
        'Farm\x20Game',
        'gone',
        'className',
        '.filter-check',
        ')\x22><path\x20d=\x22M0\x200C9\x203\x209\x2013\x200\x2024C-9\x2013-9\x203\x200\x200Z\x22\x20fill=\x22#8e1f55\x22\x20stroke=\x22#56102f\x22\x20stroke-width=\x220.8\x22/><path\x20d=\x22M0\x201C4\x207\x204\x2015\x200\x2023M0\x201C-5\x206-6\x2012-2\x2018\x22\x20stroke=\x22#c4537f\x22\x20stroke-width=\x221\x22\x20fill=\x22none\x22/></g>',
        '\x22\x20style=\x22animation-delay:',
        '\x22\x20rx=\x22',
        ')\x22\x20d=\x22M-1.6\x200Q-2.6-7\x200-10Q2.6-7\x201.6\x200Z\x22\x20fill=\x22#fff\x22\x20stroke=\x22#8aa06a\x22\x20stroke-width=\x220.5\x22/>',
        '#ff8fb8',
        '#7F1D1D',
        '#8a3a2a',
        ',<br>Could\x20you\x20please\x20help\x20with\x20this\x20QC2?<br>•\x20<a\x20href=\x22',
        'Ụt\x20ịt!',
        'host',
        'rice',
        '<path\x20class=\x22farm-spark\x22\x20d=\x22M',
        'label',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div><div\x20class=\x22time-sub\x22></div>',
        'setProperty',
        '#6faf34',
        'top',
        'mr-gap',
        'issue',
        '<path\x20class=\x22farm-spark\x22\x20style=\x22animation-delay:-',
        'farm-box',
        'M54\x20108L50\x2070L68\x2060L76\x2082',
        '#f2bd1d',
        '#FF991F',
        'body',
        'Hi\x20',
        'focus',
        '\x27,\x20\x27_blank\x27)\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22db-time\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<span\x20class=\x22db-time-icon\x22>',
        '#5cae38',
        'year',
        '#fbfbfb',
        'remain',
        'IN-',
        'mr-filter-popup',
        'transform',
        'rgba(222,\x2053,\x2011,\x200.5)',
        'db-list',
        'displayName',
        'rotate(',
        'createElement',
        'mr-progress-marker',
        '#c4e27a',
        'opt-expand',
        '.issuekey',
        '#172B4D',
        '#f2b91d',
        '\x22\x20stroke=\x22#b86f05\x22\x20stroke-width=\x220.5\x22/>',
        'Thu\x20hoạch\x20đẹp!',
        'scaleX(',
        'Không',
        '#b58900',
        '\x2054\x2048)',
        '#e8a13a',
        '#e8dcc0',
        ')\x22\x20stroke=\x22#173a10\x22\x20stroke-width=\x220.6\x22/>',
        '\x22\x20cy=\x22',
        'M0-17q-5-6-3-10M0-17q1-7\x204-9M0-17q5-3\x208-3',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20{\x20--bg-panel:\x20#ffffff;\x20--border-color:\x20#dfe1e6;\x20--text-primary:\x20#172b4d;\x20--text-label:\x20#5e6c84;\x20--bg-box:\x20#ebecf0;\x20--bg-action:\x20#fafbfc;\x20--box-shadow:\x200\x204px\x2012px\x20rgba(9,\x2030,\x2066,\x200.15);\x20--marker-color:\x20#172b4d;\x20--track-bg:\x20#ebecf0;\x20--header-bg:\x20#f4f5f7;\x20--interval-color:\x20rgba(9,\x2030,\x2066,\x200.35);\x20--btn-neutral-bg:\x20#091e420f;\x20--btn-neutral-hover:\x20#091e4224;\x20--btn-neutral-text:\x20#42526e;\x20--btn-slack-bg:\x20#1d2125;\x20--btn-slack-text:\x20#ffffff;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode)\x20{\x20--bg-panel:\x20#22272b;\x20--border-color:\x20#454f59;\x20--text-primary:\x20#b6c2cf;\x20--text-label:\x20#8c9bab;\x20--bg-box:\x20#2c333a;\x20--bg-action:\x20#1d2125;\x20--box-shadow:\x200\x204px\x2016px\x20rgba(0,\x200,\x200,\x200.6);\x20--marker-color:\x20#b6c2cf;\x20--track-bg:\x20#2c333a;\x20--header-bg:\x20#1d2125;\x20--interval-color:\x20rgba(255,\x20255,\x20255,\x200.35);\x20--btn-neutral-bg:\x20#a6c5e229;\x20--btn-neutral-hover:\x20#a6c5e23d;\x20--btn-neutral-text:\x20#b6c2cf;\x20--btn-slack-bg:\x20#b6c2cf;\x20--btn-slack-text:\x20#1d2125;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x201.\x20IRIDESCENT\x20GLASS\x20THEME\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.panel,\x20:host(.theme-iridescent)\x20.settings-content,\x20:host(.theme-iridescent)\x20.dashboard-panel\x20{\x20background:\x20linear-gradient(135deg,\x20rgba(255,\x20230,\x20240,\x200.75),\x20rgba(230,\x20245,\x20255,\x200.75),\x20rgba(245,\x20235,\x20255,\x200.75))\x20!important;\x20backdrop-filter:\x20blur(20px)\x20saturate(180%);\x20-webkit-backdrop-filter:\x20blur(20px)\x20saturate(180%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.8);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(31,\x2038,\x20135,\x200.12);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.panel,\x20:host(.dark-mode.theme-iridescent)\x20.settings-content,\x20:host(.dark-mode.theme-iridescent)\x20.dashboard-panel\x20{\x20background:\x20linear-gradient(135deg,\x20rgba(80,\x2050,\x20100,\x200.65),\x20rgba(40,\x2070,\x20110,\x200.65),\x20rgba(60,\x2050,\x2090,\x200.65))\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x20box-shadow:\x200\x208px\x2032px\x200\x20rgba(0,\x200,\x200,\x200.5);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.oslo-clock,\x20:host(.theme-iridescent)\x20.progress-container,\x20:host(.theme-iridescent)\x20.action-zone,\x20:host(.theme-iridescent)\x20.db-header\x20{\x20background:\x20transparent\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.oslo-clock,\x20:host(.dark-mode.theme-iridescent)\x20.progress-container,\x20:host(.dark-mode.theme-iridescent)\x20.action-zone,\x20:host(.dark-mode.theme-iridescent)\x20.db-header\x20{\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.3)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.7);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.progress-details\x20{\x20background:\x20rgba(0,\x200,\x200,\x200.25)\x20!important;\x20box-shadow:\x20inset\x200\x201px\x203px\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.08);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.4);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.box\x20{\x20box-shadow:\x200\x202px\x206px\x20rgba(0,0,0,0.3);\x20border:\x201px\x20solid\x20rgba(255,255,255,0.15);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.5);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.7)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.1)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-iridescent)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x202.\x20APPLE\x20VISIONOS\x20LIQUID\x20GLASS\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel,\x20:host(.theme-liquid)\x20.settings-content,\x20:host(.theme-liquid)\x20.dashboard-panel\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.12)\x20!important;\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x20-webkit-backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(110%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x20border-radius:\x2018px;\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.12),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x20transition:\x20all\x200.5s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.panel::after,\x20:host(.theme-liquid)\x20.settings-content::after,\x20:host(.theme-liquid)\x20.dashboard-panel::after\x20{\x20content:\x20\x27\x27;\x20position:\x20absolute;\x20top:\x200;\x20left:\x200;\x20right:\x200;\x20height:\x2045%;\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.2)\x200%,\x20transparent\x20100%);\x20pointer-events:\x20none;\x20z-index:\x201;\x20border-radius:\x2018px\x2018px\x200\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel,\x20:host(.dark-mode.theme-liquid)\x20.settings-content,\x20:host(.dark-mode.theme-liquid)\x20.dashboard-panel\x20{\x20background:\x20rgba(20,\x2020,\x2022,\x200.25)\x20!important;\x20backdrop-filter:\x20blur(40px)\x20saturate(180%)\x20brightness(120%);\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.15);\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,\x200,\x200,\x200.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.2);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.panel::after,\x20:host(.dark-mode.theme-liquid)\x20.settings-content::after,\x20:host(.dark-mode.theme-liquid)\x20.dashboard-panel::after\x20{\x20background:\x20linear-gradient(180deg,\x20rgba(255,255,255,0.08)\x200%,\x20transparent\x20100%);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.oslo-clock,\x20:host(.theme-liquid)\x20.progress-container,\x20:host(.theme-liquid)\x20.action-zone,\x20:host(.theme-liquid)\x20.db-header\x20{\x20background:\x20transparent\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.oslo-clock,\x20:host(.dark-mode.theme-liquid)\x20.progress-container,\x20:host(.dark-mode.theme-liquid)\x20.action-zone,\x20:host(.dark-mode.theme-liquid)\x20.db-header\x20{\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.08)\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2035%,\x20rgba(255,255,255,0.3))\x20!important;\x20backdrop-filter:\x20blur(12px);\x20-webkit-backdrop-filter:\x20blur(12px);\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.6));\x20color:\x20#172B4D\x20!important;\x20border-radius:\x208px;\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.6);\x20transition:\x20all\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.box\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20rgba(0,0,0,0.4))\x20!important;\x20border:\x201px\x20solid\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2060%,\x20rgba(255,255,255,0.15));\x20color:\x20#ffffff\x20!important;\x20box-shadow:\x200\x204px\x2012px\x20rgba(0,0,0,0.3),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.15);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.box:hover\x20{\x20transform:\x20translateY(-1px)\x20scale(1.02);\x20box-shadow:\x200\x206px\x2016px\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2040%,\x20transparent),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.8);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-details\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.3);\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.6);\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.progress-details\x20{\x20background:\x20rgba(0,\x200,\x200,\x200.2)\x20!important;\x20border-color:\x20rgba(255,255,255,0.1);\x20box-shadow:\x20inset\x200\x201px\x202px\x20rgba(255,\x20255,\x20255,\x200.05);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.2)\x20!important;\x20border:\x201px\x20solid\x20rgba(255,\x20255,\x20255,\x200.4);\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.05),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.8);\x20border-radius:\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20transition:\x20all\x200.3s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.4)\x20!important;\x20transform:\x20translateY(-2px)\x20scale(1.05);\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.1),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x201);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.05)\x20!important;\x20border-color:\x20rgba(255,\x20255,\x20255,\x200.1);\x20box-shadow:\x200\x202px\x208px\x20rgba(0,0,0,0.2),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.1);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode.theme-liquid)\x20.btn-tool:hover\x20{\x20background:\x20rgba(255,\x20255,\x20255,\x200.15)\x20!important;\x20box-shadow:\x200\x206px\x2012px\x20rgba(0,0,0,0.4),\x20inset\x200\x201px\x201px\x20rgba(255,\x20255,\x20255,\x200.25);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20DASHBOARD\x20RADAR\x20PANEL\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.dashboard-panel\x20{\x20width:\x20282px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2012px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20none;\x20flex-direction:\x20column;\x20overflow:\x20visible;\x20position:\x20relative;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-header\x20{\x20padding:\x2011px\x2012px;\x20font-size:\x2010px;\x20font-weight:\x20800;\x20text-align:\x20center;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2012px\x2012px\x200\x200;\x20letter-spacing:\x200.6px;\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20position:\x20relative;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-header\x20.btn-settings\x20{\x20position:\x20relative;\x20top:\x200;\x20left:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-filter-active::after\x20{\x20content:\x20\x27\x27;\x20position:\x20absolute;\x20top:\x201px;\x20right:\x201px;\x20width:\x206px;\x20height:\x206px;\x20border-radius:\x2050%;\x20background:\x20#EF4444;\x20box-shadow:\x200\x200\x200\x201.5px\x20var(--header-bg);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Popup\x20lọc\x20theo\x20màu\x20Deadline\x20-\x20neo\x20ngay\x20dưới\x20header,\x20không\x20bị\x20che\x20khuất\x20bởi\x20list\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-popup\x20{\x20display:\x20none;\x20position:\x20absolute;\x20bottom:\x20calc(100%\x20+\x208px);\x20right:\x208px;\x20width:\x20200px;\x20z-index:\x20999999;\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x2010px;\x20box-shadow:\x200\x2014px\x2030px\x20rgba(0,0,0,0.2);\x20padding:\x2010px;\x20text-align:\x20left;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-title\x20{\x20font-size:\x208.5px;\x20font-weight:\x20800;\x20color:\x20var(--text-label);\x20text-transform:\x20uppercase;\x20letter-spacing:\x200.5px;\x20margin-bottom:\x206px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row\x20{\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x207px;\x20font-size:\x2010.5px;\x20font-weight:\x20600;\x20color:\x20var(--text-primary);\x20padding:\x205px\x204px;\x20border-radius:\x206px;\x20cursor:\x20pointer;\x20letter-spacing:\x20normal;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-row\x20input\x20{\x20width:\x2013px;\x20height:\x2013px;\x20cursor:\x20pointer;\x20margin:\x200;\x20flex-shrink:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20{\x20display:\x20flex;\x20gap:\x206px;\x20margin-top:\x206px;\x20padding-top:\x206px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20button\x20{\x20flex:\x201;\x20font-size:\x2010px;\x20font-weight:\x20700;\x20padding:\x205px;\x20border:\x20none;\x20border-radius:\x206px;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.filter-actions\x20button:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x209px;\x20padding:\x2010px;\x20max-height:\x20420px;\x20overflow-y:\x20auto;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list::-webkit-scrollbar\x20{\x20width:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-list::-webkit-scrollbar-thumb\x20{\x20background:\x20var(--border-color);\x20border-radius:\x202px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20Card\x20gộp\x20nhóm:\x20mỗi\x20hàng\x20là\x201\x20box\x20độc\x20lập,\x20tự\x20có\x20màu\x20nền\x20riêng\x20(không\x20bọc\x20chung\x201\x20khối\x20overflow:hidden\x20để\x20tránh\x20lỗi\x20co\x20rúm)\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-group\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-group-framed\x20{\x20border:\x201.5px\x20solid\x20var(--box-accent,\x20var(--border-color));\x20border-radius:\x2014px;\x20padding:\x206px;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-card-main\x20{\x20display:\x20flex;\x20align-items:\x20flex-start;\x20gap:\x2010px;\x20padding:\x2010px\x2012px;\x20min-height:\x2040px;\x20border-radius:\x2010px;\x20border-left:\x204px\x20solid\x20var(--box-accent,\x20transparent);\x20background:\x20var(--box-bg,\x20var(--bg-box));\x20color:\x20var(--box-color,\x20var(--text-primary));\x20box-shadow:\x200\x202px\x208px\x20rgba(9,\x2030,\x2066,\x200.10);\x20cursor:\x20pointer;\x20transition:\x20transform\x200.2s\x20ease,\x20box-shadow\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-card-main:hover\x20{\x20transform:\x20translateY(-1px);\x20box-shadow:\x200\x205px\x2014px\x20rgba(9,\x2030,\x2066,\x200.16);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20align-items:\x20center;\x20justify-content:\x20center;\x20min-width:\x2044px;\x20gap:\x202px;\x20padding-top:\x201px;\x20color:\x20var(--box-color,\x20var(--text-primary));\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time-icon\x20{\x20font-size:\x2013px;\x20line-height:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-time-val\x20{\x20font-size:\x2011px;\x20font-weight:\x20800;\x20line-height:\x201.15;\x20white-space:\x20nowrap;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-info\x20{\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20flex:\x201;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-key\x20{\x20font-size:\x2011.5px;\x20font-weight:\x20800;\x20white-space:\x20nowrap;\x20overflow:\x20hidden;\x20text-overflow:\x20ellipsis;\x20display:\x20flex;\x20align-items:\x20center;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-key\x20span\x20{\x20font-weight:\x20600;\x20opacity:\x200.75;\x20font-size:\x2010px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-assignee\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20600;\x20opacity:\x200.9;\x20line-height:\x201.3;\x20white-space:\x20normal;\x20word-break:\x20break-word;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-operator\x20{\x20font-size:\x2010px;\x20font-weight:\x20700;\x20opacity:\x200.85;\x20white-space:\x20nowrap;\x20overflow:\x20hidden;\x20text-overflow:\x20ellipsis;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.db-empty\x20{\x20text-align:\x20center;\x20padding:\x2012px;\x20font-size:\x2010.5px;\x20color:\x20var(--text-label);\x20font-weight:\x20600;\x20line-height:\x201.4;\x20word-break:\x20break-word;\x20white-space:\x20normal;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20SINGLE\x20ISSUE\x20BASE\x20PANEL\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel\x20{\x20width:\x20170px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x206px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20flex;\x20flex-direction:\x20column;\x20overflow:\x20hidden;\x20transition:\x20width\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20transform\x200.4s\x20cubic-bezier(0.16,\x201,\x200.3,\x201);\x20position:\x20relative;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20{\x20width:\x20220px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-container\x20{\x20padding-top:\x2012px;\x20padding-bottom:\x2010px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-track\x20{\x20height:\x2010px;\x20margin-top:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-interval\x20{\x20height:\x2014px;\x20top:\x20-2px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-marker,\x20.panel.zoomed\x20.marker-deadline\x20{\x20height:\x2016px;\x20top:\x20-3px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-label\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-details\x20{\x20display:\x20flex;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20{\x20width:\x20auto;\x20min-width:\x2080px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20>\x20:not(.oslo-clock)\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.oslo-clock\x20{\x20border-bottom:\x20none;\x20padding:\x206px\x2012px;\x20flex-direction:\x20row;\x20gap:\x208px;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.shift-text\x20{\x20gap:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.time-sub\x20{\x20display:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize\x20{\x20position:\x20absolute;\x20top:\x204px;\x20right:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2010px;\x20font-weight:\x20bold;\x20color:\x20var(--text-label);\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings\x20{\x20position:\x20absolute;\x20top:\x204px;\x20left:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2011px;\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20color:\x20var(--text-label);\x20filter:\x20grayscale(1);\x20opacity:\x200.7;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-settings:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20filter:\x20grayscale(0);\x20opacity:\x201;}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.oslo-clock\x20{\x20position:\x20relative;\x20text-align:\x20center;\x20padding:\x208px\x200\x206px\x200;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20overflow:\x20hidden;\x20display:\x20flex;\x20flex-direction:\x20column;\x20justify-content:\x20center;\x20line-height:\x201;\x20transition:\x20all\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.norway-flag\x20{\x20display:\x20inline-block;\x20width:\x2013px;\x20height:\x209.5px;\x20background:\x20url(\x22data:image/svg+xml;utf8,<svg\x20xmlns=\x27http://www.w3.org/2000/svg\x27\x20viewBox=\x270\x200\x2022\x2016\x27><rect\x20width=\x2722\x27\x20height=\x2716\x27\x20fill=\x27%23ba0c2f\x27/><g\x20fill=\x27%23fff\x27><rect\x20width=\x274\x27\x20height=\x2716\x27\x20x=\x276\x27/><rect\x20width=\x2722\x27\x20height=\x274\x27\x20y=\x276\x27/></g><g\x20fill=\x27%2300205b\x27><rect\x20width=\x272\x27\x20height=\x2716\x27\x20x=\x277\x27/><rect\x20width=\x2722\x27\x20height=\x272\x27\x20y=\x277\x27/></g></svg>\x22)\x20no-repeat\x20center/contain;\x20vertical-align:\x20-1px;\x20margin-right:\x203px;\x20border-radius:\x201px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-fill\x20{\x20position:\x20absolute;\x20bottom:\x200;\x20left:\x200;\x20height:\x202px;\x20background:\x20rgba(34,\x20160,\x20107,\x200.5);\x20width:\x200%;\x20z-index:\x201;\x20transition:\x20width\x201s\x20linear,\x20background\x200.5s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-text\x20{\x20position:\x20relative;\x20z-index:\x202;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-main\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20800;\x20letter-spacing:\x200.5px;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-sub\x20{\x20font-size:\x209.5px;\x20font-weight:\x20600;\x20opacity:\x200.85;\x20letter-spacing:\x200px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.info-zone\x20{\x20padding:\x208px\x208px\x204px\x208px;\x20display:\x20flex;\x20flex-direction:\x20row;\x20gap:\x206px;\x20align-items:\x20stretch;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-left\x20{\x20flex:\x206.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-right\x20{\x20flex:\x203.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x204px;\x20min-width:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.label\x20{\x20font-size:\x208px;\x20color:\x20var(--text-label);\x20font-weight:\x20800;\x20text-transform:\x20uppercase;\x20margin-bottom:\x200px;\x20letter-spacing:\x200.2px;\x20white-space:\x20nowrap;\x20overflow:\x20visible;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box\x20{\x20background:\x20var(--box-bg,\x20var(--bg-box));\x20color:\x20var(--box-color,\x20var(--text-primary));\x20font-size:\x2012px;\x20font-weight:\x20800;\x20padding:\x206px\x208px;\x20border-radius:\x204px;\x20text-align:\x20left;\x20white-space:\x20nowrap;\x20display:\x20flex;\x20align-items:\x20center;\x20box-sizing:\x20border-box;\x20justify-content:\x20flex-start;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap\x20{\x20font-size:\x2011.5px;\x20font-weight:\x20700;\x20cursor:\x20pointer;\x20opacity:\x200.5;\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap.active-val\x20{\x20opacity:\x201;\x20font-weight:\x20800;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container\x20{\x20padding:\x204px\x208px\x2010px\x208px;\x20background:\x20var(--bg-panel);\x20display:\x20block;\x20border-bottom:\x201px\x20solid\x20transparent;\x20transition:\x20padding\x200.3s,\x20background\x200.2s;\x20cursor:\x20pointer;\x20user-select:\x20none;\x20-webkit-user-select:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container:hover\x20{\x20background:\x20var(--bg-action);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track\x20{\x20height:\x206px;\x20background:\x20var(--track-bg);\x20border-radius:\x203px;\x20position:\x20relative;\x20overflow:\x20visible;\x20margin-top:\x208px;\x20transition:\x20margin\x200.3s,\x20height\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track:first-child\x20{\x20margin-top:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-fill\x20{\x20background:\x20var(--box-bg,\x20#22A06B);\x20height:\x20100%;\x20width:\x200%;\x20border-radius:\x203px;\x20transition:\x20width\x200.6s\x20cubic-bezier(0.16,\x201,\x200.3,\x201),\x20background-color\x200.4s\x20ease;\x20position:\x20relative;\x20z-index:\x201;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.theme-liquid)\x20.progress-fill\x20{\x20background:\x20color-mix(in\x20srgb,\x20var(--box-bg)\x2085%,\x20transparent)\x20!important;\x20box-shadow:\x200\x200\x208px\x20var(--box-bg),\x20inset\x200\x201px\x201px\x20rgba(255,255,255,0.5);\x20border-radius:\x204px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-interval\x20{\x20position:\x20absolute;\x20top:\x20-2px;\x20height:\x2010px;\x20width:\x202px;\x20background:\x20var(--interval-color);\x20z-index:\x203;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20var(--marker-color);\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20#DE350B;\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-yellow\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20#FFC400;\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-red-warn\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20rgba(222,\x2053,\x2011,\x200.6);\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-label\x20{\x20position:\x20absolute;\x20font-size:\x208.5px;\x20font-weight:\x20700;\x20display:\x20none;\x20white-space:\x20nowrap;\x20background:\x20var(--bg-panel);\x20padding:\x201px\x203px;\x20border-radius:\x202px;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20.marker-label\x20{\x20top:\x20-14px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20.marker-label\x20{\x20top:\x2018px;\x20left:\x20auto;\x20right:\x200;\x20transform:\x20none;\x20color:\x20#DE350B;\x20padding-right:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-details\x20{\x20display:\x20none;\x20flex-direction:\x20column;\x20font-size:\x2010.5px;\x20margin-top:\x2012px;\x20gap:\x204px;\x20font-weight:\x20600;\x20padding:\x206px;\x20background:\x20var(--bg-box);\x20border-radius:\x204px;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.det-row\x20{\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.action-zone\x20{\x20padding:\x208px;\x20background:\x20var(--bg-action);\x20display:\x20flex;\x20gap:\x204px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool\x20{\x20flex:\x201;\x20height:\x2028px;\x20border:\x20none;\x20border-radius:\x204px;\x20font-weight:\x20700;\x20font-size:\x2012.5px;\x20cursor:\x20pointer;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20FARM\x20VIEW\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box\x20{\x20display:\x20none;\x20padding:\x202px\x208px\x206px\x208px;\x20position:\x20relative;\x20z-index:\x202;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.farm-view\x20.farm-box\x20{\x20display:\x20block;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.farm-view\x20.progress-container\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-garden\x20{\x20position:\x20relative;\x20border-radius:\x208px\x208px\x200\x200;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-land\x20{\x20position:\x20relative;\x20height:\x205px;\x20background:\x20#8a5a36;\x20border-radius:\x200\x200\x206px\x206px;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-water\x20{\x20position:\x20absolute;\x20top:\x200;\x20bottom:\x200;\x20left:\x200;\x20transition:\x20width\x200.6s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-flag\x20{\x20position:\x20absolute;\x20top:\x200;\x20bottom:\x200;\x20width:\x202px;\x20margin-left:\x20-1px;\x20background:\x20#ffffff;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-info\x20{\x20position:\x20relative;\x20height:\x2013px;\x20margin-top:\x202px;\x20font-size:\x209px;\x20font-weight:\x20700;\x20line-height:\x2013px;\x20font-variant-numeric:\x20tabular-nums;\x20white-space:\x20nowrap;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-target\x20{\x20position:\x20absolute;\x20top:\x200;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-label);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-deadline\x20{\x20position:\x20absolute;\x20top:\x200;\x20right:\x200;\x20color:\x20#DE350B;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-hoe\x20{\x20transform-origin:\x202px\x20-13px;\x20animation:\x20farm-hoe\x201s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-dirt\x20{\x20animation:\x20farm-dirt\x201s\x20ease-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-drop\x20{\x20animation:\x20farm-drop\x200.9s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-truck\x20{\x20animation:\x20farm-truck\x200.5s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-hoe\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(-25deg);\x20}\x2050%\x20{\x20transform:\x20rotate(15deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-dirt\x20{\x20from\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translate(4px,\x20-8px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-drop\x20{\x20from\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translate(3px,\x209px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-truck\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20}\x20to\x20{\x20transform:\x20translateY(-0.8px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-sway\x20{\x20transform-origin:\x2054px\x20108px;\x20animation:\x20farm-sway\x203s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-spark\x20{\x20animation:\x20farm-spark\x201.2s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fly\x20{\x20animation:\x20farm-fly\x209s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-wing\x20{\x20animation:\x20farm-spark\x200.35s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fall\x20{\x20animation:\x20farm-fall\x203.2s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-cloud\x20{\x20animation:\x20farm-cloud\x2014s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-sway\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(-4deg);\x20}\x2050%\x20{\x20transform:\x20rotate(4deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-spark\x20{\x200%,\x20100%\x20{\x20opacity:\x200.2;\x20}\x2050%\x20{\x20opacity:\x201;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-fly\x20{\x200%\x20{\x20transform:\x20translate(0,\x200);\x20}\x2033%\x20{\x20transform:\x20translate(40px,\x20-10px);\x20}\x2066%\x20{\x20transform:\x20translate(75px,\x206px);\x20}\x20100%\x20{\x20transform:\x20translate(115px,\x20-6px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-fall\x20{\x200%\x20{\x20transform:\x20translate(0,\x200);\x20opacity:\x201;\x20}\x20100%\x20{\x20transform:\x20translate(6px,\x2024px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-cloud\x20{\x20from\x20{\x20transform:\x20translateX(0);\x20}\x20to\x20{\x20transform:\x20translateX(60px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-wind\x20{\x20transform-origin:\x2054px\x20108px;\x20animation:\x20farm-wind\x205s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20{\x20position:\x20absolute;\x20left:\x200;\x20top:\x200;\x20width:\x20100%;\x20height:\x20100%;\x20pointer-events:\x20none;\x20overflow:\x20hidden;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20.water-btn,\x20.farm-fun\x20.pet-turn,\x20.farm-fun\x20.bug-wrap\x20{\x20pointer-events:\x20auto;\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-plant\x20{\x20cursor:\x20pointer;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-shake\x20{\x20animation:\x20farm-shake\x200.8s\x20ease-in-out;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-pop\x20{\x20animation:\x20farm-pop\x200.8s\x20ease-out;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-cloud\x20{\x20animation:\x20fx-cloud\x203s\x20linear\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-rain\x20{\x20opacity:\x200;\x20animation:\x20fx-rain\x200.7s\x20linear\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-rise\x20{\x20opacity:\x200;\x20animation:\x20fx-rise\x201.4s\x20ease-out\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-drop\x20{\x20animation:\x20fx-drop\x200.9s\x20cubic-bezier(0.5,\x200,\x201,\x200.6)\x20forwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.fx-wiggle\x20{\x20animation:\x20fx-wiggle\x200.6s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-move\x20.pet-leg\x20{\x20animation:\x20pet-leg\x200.7s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-tail\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20bottom\x20right;\x20animation:\x20pet-leg\x201.2s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun\x20.pose-walk,\x20.farm-fun\x20.pose-sit,\x20.farm-fun\x20.pose-sleep,\x20.farm-fun\x20.pet-ball\x20{\x20display:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-fun[data-pose=\x22walk\x22]\x20.pose-walk,\x20.farm-fun[data-pose=\x22sit\x22]\x20.pose-sit,\x20.farm-fun[data-pose=\x22play\x22]\x20.pose-sit,\x20.farm-fun[data-pose=\x22sleep\x22]\x20.pose-sleep,\x20.farm-fun[data-pose=\x22play\x22]\x20.pet-ball\x20{\x20display:\x20inline;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-wing\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20bottom;\x20animation:\x20farm-flap\x200.35s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-ball\x20{\x20animation:\x20pet-ball\x201.6s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-ball\x20{\x200%,\x20100%\x20{\x20transform:\x20translate(0,\x200);\x20}\x2030%\x20{\x20transform:\x20translate(5px,\x20-7px);\x20}\x2060%\x20{\x20transform:\x20translate(8px,\x200);\x20}\x2080%\x20{\x20transform:\x20translate(3px,\x20-1px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.pet-jump\x20{\x20animation:\x20pet-jump\x200.6s\x20ease-out\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-shake\x20{\x200%,\x20100%\x20{\x20transform:\x20rotate(0);\x20}\x2020%\x20{\x20transform:\x20rotate(-9deg);\x20}\x2040%\x20{\x20transform:\x20rotate(8deg);\x20}\x2060%\x20{\x20transform:\x20rotate(-6deg);\x20}\x2080%\x20{\x20transform:\x20rotate(3deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-pop\x20{\x2040%\x20{\x20transform:\x20scale(1.12);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-cloud\x20{\x20from\x20{\x20transform:\x20translateX(-10px);\x20}\x20to\x20{\x20transform:\x20translateX(170px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-rain\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20opacity:\x201;\x20}\x20to\x20{\x20transform:\x20translateY(28px);\x20opacity:\x200.3;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-rise\x20{\x200%\x20{\x20opacity:\x200;\x20transform:\x20translateY(4px);\x20}\x2030%\x20{\x20opacity:\x201;\x20}\x20100%\x20{\x20opacity:\x200;\x20transform:\x20translateY(-12px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-drop\x20{\x2070%\x20{\x20transform:\x20translateY(22px);\x20opacity:\x201;\x20}\x2085%\x20{\x20transform:\x20translateY(19px);\x20}\x20100%\x20{\x20transform:\x20translateY(22px);\x20opacity:\x200;\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20fx-wiggle\x20{\x20from\x20{\x20transform:\x20translateX(-2px);\x20}\x20to\x20{\x20transform:\x20translateX(2px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-leg\x20{\x20from\x20{\x20transform:\x20rotate(-12deg);\x20}\x20to\x20{\x20transform:\x20rotate(14deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20pet-jump\x20{\x2050%\x20{\x20transform:\x20translateY(-10px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-cheer\x20{\x20animation:\x20farm-cheer\x200.6s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-cheer\x20{\x20from\x20{\x20transform:\x20translateY(0);\x20}\x20to\x20{\x20transform:\x20translateY(-3px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-walk\x20{\x20animation:\x20farm-walk\x206s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-drive\x20{\x20animation:\x20farm-walk\x208s\x20ease-in-out\x20infinite;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-bird\x20{\x20animation:\x20farm-bird\x2011s\x20linear\x20infinite\x20backwards;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-flap\x20{\x20transform-box:\x20fill-box;\x20transform-origin:\x20center;\x20animation:\x20farm-flap\x200.4s\x20ease-in-out\x20infinite\x20alternate;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-wind\x20{\x200%,\x2055%,\x20100%\x20{\x20transform:\x20skewX(0deg);\x20}\x2065%\x20{\x20transform:\x20skewX(-9deg);\x20}\x2075%\x20{\x20transform:\x20skewX(3deg);\x20}\x2085%\x20{\x20transform:\x20skewX(-4deg);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-walk\x20{\x200%,\x20100%\x20{\x20transform:\x20translateX(0);\x20}\x2045%,\x2055%\x20{\x20transform:\x20translateX(-20px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-bird\x20{\x20from\x20{\x20transform:\x20translateX(-10px);\x20}\x20to\x20{\x20transform:\x20translateX(185px);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20@keyframes\x20farm-flap\x20{\x20from\x20{\x20transform:\x20scaleY(1);\x20}\x20to\x20{\x20transform:\x20scaleY(0.2);\x20}\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box[data-motion=\x22off\x22]\x20*:not(.farm-fx):not(.farm-shake):not(.farm-pop)\x20{\x20animation:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.farm-box[data-motion=\x22off\x22]\x20.farm-fall\x20{\x20display:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20/*\x20---\x20FLOATING\x20SETTINGS\x20POP-UP\x20---\x20*/\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-popup\x20{\x20display:\x20none;\x20position:\x20absolute;\x20bottom:\x20calc(100%\x20+\x2014px);\x20width:\x20220px;\x20z-index:\x20999999;\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20{\x20background:\x20var(--bg-panel);\x20padding:\x2014px;\x20border-radius:\x2012px;\x20box-sizing:\x20border-box;\x20width:\x20100%;\x20max-height:\x2080vh;\x20overflow-y:\x20auto;\x20box-shadow:\x200\x2016px\x2040px\x20rgba(0,0,0,0.25);\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x2012px;\x20border:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.setting-title\x20{\x20font-size:\x208.5px;\x20font-weight:\x20800;\x20color:\x20var(--text-label);\x20display:\x20block;\x20margin-bottom:\x204px;\x20text-transform:\x20uppercase;\x20letter-spacing:\x200.5px;\x20opacity:\x200.9;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select\x20{\x20width:\x20100%;\x20padding:\x205px;\x20font-size:\x2011px;\x20border-radius:\x206px;\x20border:\x201px\x20solid\x20var(--border-color);\x20background:\x20var(--bg-box);\x20color:\x20var(--text-primary);\x20cursor:\x20pointer;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content\x20select:focus\x20{\x20outline:\x20none;\x20border-color:\x20#0C66E4;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg\x20{\x20padding:\x207px;\x20background:\x20#0C66E4;\x20color:\x20white;\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-save-cfg:hover\x20{\x20background:\x20#0052CC;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg\x20{\x20padding:\x207px;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--text-primary);\x20border:\x20none;\x20border-radius:\x206px;\x20font-weight:\x20bold;\x20cursor:\x20pointer;\x20font-size:\x2011px;\x20transition:\x20background\x200.2s;}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-cancel-cfg:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar\x20{\x20width:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.settings-content::-webkit-scrollbar-thumb\x20{\x20background:\x20var(--border-color);\x20border-radius:\x202px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'toggle',
        'M54\x20108Q52\x20',
        'radialGradient\x20cx=\x220.35\x22\x20cy=\x220.3\x22\x20r=\x220.75\x22',
        '\x20<span>[',
        '#b7922a',
        'no-store',
        'Task:\x20[',
        '<span\x20class=\x22gap-val\x22></span>',
        'textContent',
        ',\x20Alt+Shift+',
        'contextmenu',
        's\x22\x20d=\x22M',
        '826VYNIba',
        'farm',
        'url(#fsoil)',
        '\x22\x20r=\x221\x22\x20fill=\x22',
        'replace',
        'openfolder://'
    ];
    _0x3057 = function () {
        return _0x5d3cdb;
    };
    return _0x3057();
}
