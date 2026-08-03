// ==UserScript==
// @name         Jira Tool Pro (Live-Sync & Auth Guard Edition)
// @namespace    http://tampermonkey.net/
// @version      7.14
// @description  Bản 7.14: Fix triệt để lỗi Browser Cache khi Polling API, xử lý Iframe/Opera mở Folder mượt mà và cập nhật Form Simple Slack.
// @match        *://kolbiss.jira.com/*
// @grant        GM_notification
// @updateURL    https://jira-pro-js.pages.dev/jira_tool.js
// @downloadURL  https://jira-pro-js.pages.dev/jira_tool.js
// ==/UserScript==

/* eslint-disable */
/* jshint ignore:start */
function _0x1256(_0x195091, _0x16e3ac) {
    _0x195091 = _0x195091 - 0x7f;
    const _0xac0d6f = _0xac0d();
    let _0x1256f6 = _0xac0d6f[_0x195091];
    return _0x1256f6;
}
function _0xac0d() {
    const _0x5a3c4d = [
        'name',
        'panel',
        'same-origin',
        'open',
        '74216zlVPht',
        'btn-minimize',
        'minute',
        '#FFC400',
        'button',
        'getTime',
        '12h\x20->\x200h\x20trước\x20Deadline',
        'light',
        'toLocaleTimeString',
        'iframe',
        'N/A',
        'info-zone',
        '516zFyxEl',
        '#172B4D',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TARGET\x20GAP</div>',
        '</a>,\x20',
        'Europe/Oslo',
        'string',
        '00:30-08:30',
        'day',
        'innerHTML',
        'body',
        'className',
        '24h\x20->\x2012h\x20trước\x20Deadline',
        '<span\x20class=\x22gap-val\x22></span>',
        'style',
        'write',
        'mervyn-shadow-host',
        '\x20|\x20QC2:\x20',
        '<br>•\x20Deadline:\x20',
        '-30px',
        'Jira\x20Tool\x20Pro\x20-\x20Auth\x20Error:',
        'text/plain',
        '.progress-container',
        'clipboard',
        'mr-progress-details',
        'appendChild',
        'addEventListener',
        'created',
        'zoomed',
        'No\x20Data',
        '69WKyEBb',
        'remain',
        'writeText',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#ffffff;\x20--border-color:\x20#dfe1e6;\x20--text-primary:\x20#172b4d;\x20--text-label:\x20#5e6c84;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#ebecf0;\x20--bg-action:\x20#fafbfc;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2012px\x20rgba(9,\x2030,\x2066,\x200.15);\x20--marker-color:\x20#172b4d;\x20--track-bg:\x20#ebecf0;\x20--header-bg:\x20#f4f5f7;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(9,\x2030,\x2066,\x200.35);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#091e420f;\x20--btn-neutral-hover:\x20#091e4224;\x20--btn-neutral-text:\x20#42526e;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-slack-bg:\x20#1d2125;\x20--btn-slack-text:\x20#ffffff;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20:host(.dark-mode)\x20{\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-panel:\x20#22272b;\x20--border-color:\x20#454f59;\x20--text-primary:\x20#b6c2cf;\x20--text-label:\x20#8c9bab;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--bg-box:\x20#2c333a;\x20--bg-action:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--box-shadow:\x200\x204px\x2016px\x20rgba(0,\x200,\x200,\x200.6);\x20--marker-color:\x20#b6c2cf;\x20--track-bg:\x20#2c333a;\x20--header-bg:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--interval-color:\x20rgba(255,\x20255,\x20255,\x200.35);\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-neutral-bg:\x20#a6c5e229;\x20--btn-neutral-hover:\x20#a6c5e23d;\x20--btn-neutral-text:\x20#b6c2cf;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20--btn-slack-bg:\x20#b6c2cf;\x20--btn-slack-text:\x20#1d2125;\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel\x20{\x20width:\x20170px;\x20background:\x20var(--bg-panel);\x20border:\x201px\x20solid\x20var(--border-color);\x20border-radius:\x206px;\x20box-shadow:\x20var(--box-shadow);\x20font-family:\x20-apple-system,\x20BlinkMacSystemFont,\x20\x27Segoe\x20UI\x27,\x20Roboto,\x20sans-serif;\x20display:\x20flex;\x20flex-direction:\x20column;\x20overflow:\x20hidden;\x20transition:\x20width\x200.3s\x20cubic-bezier(0.4,\x200,\x200.2,\x201);\x20position:\x20relative;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20{\x20width:\x20240px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-container\x20{\x20padding-top:\x2018px;\x20padding-bottom:\x2022px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-track\x20{\x20height:\x2010px;\x20margin-top:\x204px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-interval\x20{\x20height:\x2014px;\x20top:\x20-2px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.progress-marker,\x20.panel.zoomed\x20.marker-deadline\x20{\x20height:\x2016px;\x20top:\x20-3px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.zoomed\x20.marker-label\x20{\x20display:\x20block;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20{\x20width:\x20auto;\x20min-width:\x2080px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20>\x20:not(.oslo-clock)\x20{\x20display:\x20none\x20!important;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.oslo-clock\x20{\x20border-bottom:\x20none;\x20padding:\x206px\x2012px;\x20flex-direction:\x20row;\x20gap:\x208px;\x20align-items:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.shift-text\x20{\x20gap:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.panel.minimized\x20.time-sub\x20{\x20display:\x20none;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize\x20{\x20position:\x20absolute;\x20top:\x204px;\x20right:\x204px;\x20background:\x20none;\x20border:\x20none;\x20font-size:\x2010px;\x20font-weight:\x20bold;\x20color:\x20var(--text-label);\x20cursor:\x20pointer;\x20padding:\x202px\x206px;\x20border-radius:\x203px;\x20z-index:\x2020;\x20transition:\x20background\x200.2s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-minimize:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.oslo-clock\x20{\x20position:\x20relative;\x20text-align:\x20center;\x20padding:\x208px\x200\x206px\x200;\x20background:\x20var(--header-bg);\x20color:\x20var(--text-primary);\x20border-bottom:\x201px\x20solid\x20var(--border-color);\x20overflow:\x20hidden;\x20display:\x20flex;\x20flex-direction:\x20column;\x20justify-content:\x20center;\x20line-height:\x201;\x20transition:\x20all\x200.3s;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.norway-flag\x20{\x20display:\x20inline-block;\x20width:\x2013px;\x20height:\x209.5px;\x20background:\x20url(\x22data:image/svg+xml;utf8,<svg\x20xmlns=\x27http://www.w3.org/2000/svg\x27\x20viewBox=\x270\x200\x2022\x2016\x27><rect\x20width=\x2722\x27\x20height=\x2716\x27\x20fill=\x27%23ba0c2f\x27/><g\x20fill=\x27%23fff\x27><rect\x20width=\x274\x27\x20height=\x2716\x27\x20x=\x276\x27/><rect\x20width=\x2722\x27\x20height=\x274\x27\x20y=\x276\x27/></g><g\x20fill=\x27%2300205b\x27><rect\x20width=\x272\x27\x20height=\x2716\x27\x20x=\x277\x27/><rect\x20width=\x2722\x27\x20height=\x272\x27\x20y=\x277\x27/></g></svg>\x22)\x20no-repeat\x20center/contain;\x20vertical-align:\x20-1px;\x20margin-right:\x203px;\x20border-radius:\x201px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-fill\x20{\x20position:\x20absolute;\x20bottom:\x200;\x20left:\x200;\x20height:\x202px;\x20background:\x20rgba(34,\x20160,\x20107,\x200.5);\x20width:\x200%;\x20z-index:\x201;\x20transition:\x20width\x201s\x20linear,\x20background\x200.5s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.shift-text\x20{\x20position:\x20relative;\x20z-index:\x202;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x205px;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-main\x20{\x20font-size:\x2010.5px;\x20font-weight:\x20800;\x20letter-spacing:\x200.5px;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.time-sub\x20{\x20font-size:\x209.5px;\x20font-weight:\x20600;\x20opacity:\x200.85;\x20letter-spacing:\x200px;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.info-zone\x20{\x20padding:\x208px\x208px\x204px\x208px;\x20display:\x20flex;\x20flex-direction:\x20row;\x20gap:\x206px;\x20align-items:\x20stretch;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-left\x20{\x20flex:\x206.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20min-width:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.stat-right\x20{\x20flex:\x203.5;\x20display:\x20flex;\x20flex-direction:\x20column;\x20gap:\x203px;\x20min-width:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.label\x20{\x20font-size:\x207.5px;\x20color:\x20var(--text-label);\x20font-weight:\x20700;\x20text-transform:\x20uppercase;\x20margin-bottom:\x202px;\x20letter-spacing:\x200.2px;\x20white-space:\x20nowrap;\x20overflow:\x20visible;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box\x20{\x20font-size:\x2011px;\x20font-weight:\x20bold;\x20padding:\x204px\x208px;\x20border-radius:\x203px;\x20text-align:\x20left;\x20background:\x20var(--bg-box);\x20color:\x20var(--text-primary);\x20white-space:\x20nowrap;\x20display:\x20flex;\x20align-items:\x20center;\x20height:\x20100%;\x20box-sizing:\x20border-box;\x20justify-content:\x20flex-start;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap\x20{\x20font-size:\x2011px;\x20font-weight:\x20500;\x20letter-spacing:\x20-0.2px;\x20padding:\x204px\x208px;\x20cursor:\x20pointer;\x20opacity:\x200.5;\x20transition:\x20all\x200.2s\x20ease;\x20justify-content:\x20flex-start;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.box-gap.active-val\x20{\x20opacity:\x201;\x20font-weight:\x20800;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container\x20{\x20padding:\x204px\x208px\x2010px\x208px;\x20background:\x20var(--bg-panel);\x20display:\x20block;\x20border-bottom:\x201px\x20solid\x20transparent;\x20transition:\x20padding\x200.3s,\x20background\x200.2s;\x20cursor:\x20pointer;\x20user-select:\x20none;\x20-webkit-user-select:\x20none;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-container:hover\x20{\x20background:\x20var(--bg-action);\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track\x20{\x20height:\x206px;\x20background:\x20var(--track-bg);\x20border-radius:\x203px;\x20position:\x20relative;\x20overflow:\x20visible;\x20margin-top:\x208px;\x20transition:\x20margin\x200.3s,\x20height\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-track:first-child\x20{\x20margin-top:\x200;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-fill\x20{\x20height:\x20100%;\x20width:\x200%;\x20border-radius:\x203px;\x20background:\x20#22A06B;\x20transition:\x20width\x200.5s\x20linear,\x20background\x200.5s;\x20position:\x20relative;\x20z-index:\x201;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-interval\x20{\x20position:\x20absolute;\x20top:\x20-2px;\x20height:\x2010px;\x20width:\x202px;\x20background:\x20var(--interval-color);\x20z-index:\x203;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20var(--marker-color);\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20{\x20position:\x20absolute;\x20top:\x20-3px;\x20height:\x2012px;\x20width:\x202.5px;\x20background:\x20#DE350B;\x20display:\x20none;\x20z-index:\x205;\x20border-radius:\x201px;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-yellow\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20#FFC400;\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-red-warn\x20{\x20position:\x20absolute;\x20top:\x200;\x20height:\x20100%;\x20width:\x202.5px;\x20background:\x20rgba(222,\x2053,\x2011,\x200.6);\x20display:\x20none;\x20z-index:\x204;\x20transition:\x20height\x200.3s,\x20top\x200.3s;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-label\x20{\x20position:\x20absolute;\x20font-size:\x208.5px;\x20font-weight:\x20700;\x20display:\x20none;\x20white-space:\x20nowrap;\x20background:\x20var(--bg-panel);\x20padding:\x201px\x203px;\x20border-radius:\x202px;\x20z-index:\x2010;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-marker\x20.marker-label\x20{\x20top:\x20-14px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.marker-deadline\x20.marker-label\x20{\x20top:\x2018px;\x20left:\x20auto;\x20right:\x200;\x20transform:\x20none;\x20color:\x20#DE350B;\x20padding-right:\x200;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.progress-details\x20{\x20display:\x20none;\x20flex-direction:\x20column;\x20font-size:\x2010.5px;\x20margin-top:\x2024px;\x20gap:\x204px;\x20font-weight:\x20600;\x20padding:\x206px;\x20background:\x20var(--bg-box);\x20border-radius:\x204px;\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.det-row\x20{\x20display:\x20flex;\x20justify-content:\x20space-between;\x20align-items:\x20center;\x20}\x0a\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.action-zone\x20{\x20padding:\x208px;\x20background:\x20var(--bg-action);\x20display:\x20flex;\x20gap:\x204px;\x20border-top:\x201px\x20solid\x20var(--border-color);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool\x20{\x20flex:\x201;\x20height:\x2028px;\x20border:\x20none;\x20border-radius:\x204px;\x20font-weight:\x20700;\x20font-size:\x2012.5px;\x20cursor:\x20pointer;\x20display:\x20flex;\x20align-items:\x20center;\x20justify-content:\x20center;\x20background:\x20var(--btn-neutral-bg);\x20color:\x20var(--btn-neutral-text);\x20transition:\x20all\x200.2s\x20ease;\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20.btn-tool:hover\x20{\x20background:\x20var(--btn-neutral-hover);\x20color:\x20var(--text-primary);\x20}\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'numeric',
        'lbl-deadline',
        'includes',
        'emoji',
        '171BeYnON',
        'remove',
        '16:00-00:30',
        'pct',
        'warn',
        'U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery',
        'log',
        'customfield_10800',
        '(<b>',
        'en-GB',
        'customfield_11300',
        'mr-marker-red',
        'toggle',
        'shadowRoot',
        'description',
        'width',
        'openfolder://',
        'Jira\x20Tool\x20Pro\x20-\x20API\x20Fetch\x20Error:',
        'getSeconds',
        'contains',
        '</div><div\x20class=\x22time-sub\x22>[',
        'rel',
        'trim',
        'Closed',
        'Jira\x20Tool\x20Pro\x20Loop\x20Error:',
        'btn-tool',
        '(prefers-color-scheme:\x20dark)',
        'join',
        'Hi\x20',
        'formatToParts',
        '10px',
        'mr-shift-fill',
        'div',
        'json',
        '08:30-16:00',
        'click',
        'min',
        'round',
        '.gap-val',
        'Overdue\x20',
        'fields',
        'max',
        '🟢\x20Jira\x20Tool\x20Pro:\x20Đã\x20xác\x20thực\x20phân\x20quyền\x20cấp\x20cao\x20cho\x20',
        'Copied\x20path!',
        'dark-mode',
        'getAttribute',
        'action-zone',
        'classList',
        'beforeend',
        'display',
        'innerText',
        'link[rel*=\x27icon\x27]',
        'done',
        '638oSChxl',
        'forEach',
        '2106604qZtmIQ',
        'createElement',
        'bottom',
        ',<br>Could\x20you\x20please\x20help\x20with\x20this\x20QC2?<br>•\x20<a\x20href=\x22',
        'm\x20remaining)',
        'position:\x20absolute;\x20bottom:\x20-30px;\x20left:\x2050%;\x20transform:\x20translateX(-50%);\x20background:\x20var(--btn-slack-bg);\x20color:\x20var(--btn-slack-text);\x20font-size:\x2010px;\x20padding:\x204px\x208px;\x20border-radius:\x204px;\x20opacity:\x200;\x20transition:\x20all\x200.3s;\x20white-space:\x20nowrap;\x20pointer-events:\x20none;\x20z-index:\x2010;',
        '/browse/',
        ',\x0aCould\x20you\x20please\x20help\x20with\x20this\x20QC2?\x0a•\x20',
        '5752434hSXtYZ',
        'abs',
        'Left-Click:\x20Mở\x20Full\x20|\x20Right-Click:\x20Mở\x20Client\x20Tag',
        'API\x20fetch\x20failed:\x20',
        'querySelector',
        'summary',
        'resolved',
        '\x0aThank\x20you!',
        'box',
        '_blank',
        'mr-timer',
        '#E9F2FF',
        'then',
        'mr-fill-2',
        'mr-shift-text',
        'none',
        'customfield_15682',
        '#FF991F',
        'type',
        '134970rflimj',
        'text/html',
        'no-cache',
        '#22A06B',
        'title',
        'mr-marker-target',
        'reset',
        'toLocaleString',
        '#ffffff',
        '01:30-09:30',
        '#DE350B',
        'UTC',
        'matches',
        'fillText',
        'customfield_10602',
        'background',
        'add',
        'getMinutes',
        'status',
        'head',
        'mr-marker-red-warn',
        '5XgfeUM',
        'host',
        'flex',
        'url',
        '\x0aOP:\x20',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20',
        'var(--text-primary)',
        'replace',
        'insertAdjacentHTML',
        'documentElement',
        'cssText',
        'test',
        '<br>Thank\x20you!',
        'link',
        'shortcut\x20icon',
        'mr-marker-yellow',
        'getContext',
        'var(--bg-box)',
        '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-1\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-1\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-track\x22\x20id=\x22track-2\x22\x20style=\x22display:none;\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2016.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2033.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2050.000%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2066.666%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-interval\x22\x20style=\x22left:\x2083.333%\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-fill\x22\x20id=\x22mr-fill-2\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-marker\x22\x20id=\x22mr-marker-target\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-target\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-deadline\x22\x20id=\x22mr-marker-deadline\x22><div\x20class=\x22marker-label\x22\x20id=\x22lbl-deadline\x22>--:--</div></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-yellow\x22\x20id=\x22mr-marker-yellow\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22marker-red-warn\x22\x20id=\x22mr-marker-red-warn\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22progress-details\x22\x20id=\x22mr-progress-details\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#FF991F;\x22><span>🎯\x20To\x20Target:</span>\x20<span\x20id=\x22det-target\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22det-row\x22\x20style=\x22color:\x20#DE350B;\x22><span>🚨\x20To\x20Deadline:</span>\x20<span\x20id=\x22det-deadline\x22>--</span></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20',
        'href',
        'year',
        'icon',
        'image/png',
        'Copied\x20Full\x20Slack!',
        'mr-fill-1',
        'stat-left',
        'rgba(222,\x2053,\x2011,\x200.5)',
        '253376xnmMpe',
        'mr-folder-iframe',
        'pathname',
        'textContent',
        'Task:\x20',
        'assignee',
        'det-target',
        'noopener\x20noreferrer',
        'font',
        'lbl-target',
        'canvas',
        '\x0aDL:\x20',
        '#0C66E4',
        'en-US',
        'error',
        'month',
        '?fields=summary,description,created,customfield_15682,customfield_10701,customfield_10602,customfield_11300,customfield_10800,assignee,status&_=',
        'split',
        'block',
        'xo-editing',
        'now',
        'push',
        '/favicon.ico',
        'Loading...',
        'Opening\x20folder...',
        '<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div><div\x20class=\x22time-sub\x22></div>',
        'stopPropagation',
        'Unassigned',
        '6188252yAJxuM',
        '/rest/api/3/myself',
        'getHours',
        'matchMedia',
        'value',
        'hour',
        'm\x20remaining</b>)',
        'getElementById',
        'match',
        '\x0a•\x20Deadline:\x20',
        'displayName',
        'color',
        'floor',
        'oslo-clock',
        '48815mosEqT',
        '1rxKlBo',
        'opacity',
        'mr-gap',
        'toLowerCase',
        'Z:\x5c01.Ursin\x20Photo',
        '<div\x20class=\x22label\x22\x20style=\x22text-align:\x20left;\x20padding-left:\x202px;\x22>TIME\x20LEFT</div>',
        '🔴\x20Jira\x20Tool\x20Pro:\x20Truy\x20cập\x20bị\x20TỪ\x20CHỐI.\x20Bạn\x20không\x20thuộc\x20nhóm\x20Editor\x20(E).',
        'left',
        'box\x20box-gap',
        'preventDefault',
        '2-digit',
        'data-theme',
        'Thu\x20gọn\x20/\x20Phóng\x20to'
    ];
    _0xac0d = function () {
        return _0x5a3c4d;
    };
    return _0xac0d();
}
(function (_0x1136b1, _0x1297ac) {
    const _0x2c559e = _0x1256, _0x30342d = _0x1136b1();
    while (!![]) {
        try {
            const _0x21cdea = -parseInt(_0x2c559e(0x9b)) / 0x1 * (-parseInt(_0x2c559e(0x114)) / 0x2) + -parseInt(_0x2c559e(0xd5)) / 0x3 * (parseInt(_0x2c559e(0xac)) / 0x4) + -parseInt(_0x2c559e(0x144)) / 0x5 * (parseInt(_0x2c559e(0x11c)) / 0x6) + parseInt(_0x2c559e(0x8c)) / 0x7 + -parseInt(_0x2c559e(0x15f)) / 0x8 * (parseInt(_0x2c559e(0xdd)) / 0x9) + parseInt(_0x2c559e(0x12f)) / 0xa * (parseInt(_0x2c559e(0x112)) / 0xb) + -parseInt(_0x2c559e(0xb8)) / 0xc * (parseInt(_0x2c559e(0x9a)) / 0xd);
            if (_0x21cdea === _0x1297ac)
                break;
            else
                _0x30342d['push'](_0x30342d['shift']());
        } catch (_0x4dba41) {
            _0x30342d['push'](_0x30342d['shift']());
        }
    }
}(_0xac0d, 0x8b83a), (function () {
    'use strict';
    const _0x2bdaea = _0x1256;
    let _0x4e1b80 = 0x0, _0x3ecf8f = 0x0, _0x4881ac = null, _0x3d8a15 = ![], _0x13d179 = null, _0x519535 = null, _0x4bae2e = null, _0x392117 = null, _0x39e610 = null, _0xb0e231 = null, _0x50ddb1 = null, _0x4fc421 = null, _0x182bf4 = 'Unassigned', _0x161a85 = _0x2bdaea(0x8b), _0x1ab0f3 = '', _0x3f9c72 = location['href'], _0x3e2524 = 0x0, _0x2098af = ![], _0x1befd8 = {
            'emoji': null,
            'url': null
        };
    function _0x454848() {
        const _0x2a8671 = _0x2bdaea, _0x4d50f9 = new Date(), _0x8e9304 = new Date(_0x4d50f9[_0x2a8671(0x136)](_0x2a8671(0x16c), { 'timeZone': _0x2a8671(0xbc) })), _0x36e2e5 = new Date(_0x4d50f9[_0x2a8671(0x136)](_0x2a8671(0x16c), { 'timeZone': _0x2a8671(0x13a) }));
        return Math[_0x2a8671(0x102)]((_0x8e9304[_0x2a8671(0xb1)]() - _0x36e2e5[_0x2a8671(0xb1)]()) / 0x36ee80);
    }
    function _0x26974d() {
        const _0xcb4a1c = _0x2bdaea, _0x1813d2 = new Date(), _0x22a204 = _0x454848() === 0x2, _0x36f44e = new Date(_0x1813d2[_0xcb4a1c(0x136)](_0xcb4a1c(0x16c), { 'timeZone': _0xcb4a1c(0xbc) })), _0x484719 = _0x36f44e[_0xcb4a1c(0x8e)]() + _0x36f44e[_0xcb4a1c(0x140)]() / 0x3c + _0x36f44e[_0xcb4a1c(0xef)]() / 0xe10;
        let _0x873fcd = '', _0x214926 = 0x0, _0x543fe5 = 0x0, _0x4fb7d6 = 0x0;
        if (_0x22a204) {
            if (_0x484719 >= 1.5 && _0x484719 < 9.5)
                _0x873fcd = _0xcb4a1c(0x138), _0x214926 = 1.5, _0x543fe5 = 9.5, _0x4fb7d6 = 0x8;
            else
                _0x484719 >= 9.5 && _0x484719 < 0x11 ? (_0x873fcd = '09:30-17:00', _0x214926 = 9.5, _0x543fe5 = 0x11, _0x4fb7d6 = 7.5) : (_0x873fcd = '17:00-01:30', _0x214926 = 0x11, _0x543fe5 = 25.5, _0x4fb7d6 = 8.5);
        } else {
            if (_0x484719 >= 0.5 && _0x484719 < 8.5)
                _0x873fcd = _0xcb4a1c(0xbe), _0x214926 = 0.5, _0x543fe5 = 8.5, _0x4fb7d6 = 0x8;
            else
                _0x484719 >= 8.5 && _0x484719 < 0x10 ? (_0x873fcd = _0xcb4a1c(0xff), _0x214926 = 8.5, _0x543fe5 = 0x10, _0x4fb7d6 = 7.5) : (_0x873fcd = _0xcb4a1c(0xdf), _0x214926 = 0x10, _0x543fe5 = 24.5, _0x4fb7d6 = 8.5);
        }
        let _0x53f047 = _0x484719;
        _0x214926 >= 0x10 && _0x484719 < 0x10 && (_0x53f047 = _0x484719 + 0x18);
        let _0x5c22d8 = _0x543fe5 - _0x53f047, _0x4c011a = (_0x53f047 - _0x214926) / _0x4fb7d6 * 0x64, _0xfb2625 = Math['floor'](_0x5c22d8), _0x2f34ff = Math[_0xcb4a1c(0x98)]((_0x5c22d8 - _0xfb2625) * 0x3c);
        return {
            'label': _0x873fcd,
            'remain': _0xfb2625 + 'h\x20' + _0x2f34ff + 'm',
            'pct': Math[_0xcb4a1c(0x101)](0x64, Math['max'](0x0, _0x4c011a))
        };
    }
    function _0x108d1d(_0x17dfaa) {
        const _0x362806 = _0x2bdaea, _0x1bdde8 = new Intl['DateTimeFormat'](_0x362806(0xe6), {
                'timeZone': 'Europe/Oslo',
                'hour12': ![],
                'year': _0x362806(0xd9),
                'month': _0x362806(0xa5),
                'day': _0x362806(0xa5),
                'hour': _0x362806(0xa5),
                'minute': '2-digit'
            }), _0x36be49 = _0x1bdde8[_0x362806(0xfa)](_0x17dfaa);
        let _0x4a6513 = {};
        return _0x36be49[_0x362806(0x113)](_0xf0b838 => _0x4a6513[_0xf0b838[_0x362806(0x12e)]] = _0xf0b838['value']), _0x4a6513;
    }
    function _0x26bed0(_0x292828) {
        const _0x4ab256 = _0x2bdaea;
        if (!_0x292828 || _0x292828 === _0x4ab256(0x8b))
            return _0x4ab256(0x8b);
        const _0x39f6d0 = String(_0x292828)[_0x4ab256(0x94)](/\(([^)]+)\)/);
        return _0x39f6d0 ? _0x39f6d0[0x1][_0x4ab256(0xf3)]() : String(_0x292828)[_0x4ab256(0x81)]('\x20')[0x0][_0x4ab256(0xf3)]();
    }
    function _0x56e8ad(_0x4a2277) {
        const _0x5e914c = _0x2bdaea;
        if (_0x4a2277 > 0x78)
            return {
                'bg': _0x5e914c(0x132),
                'color': _0x5e914c(0x137),
                'icon': '🟢'
            };
        if (_0x4a2277 > 0x3c)
            return {
                'bg': _0x5e914c(0xaf),
                'color': _0x5e914c(0xb9),
                'icon': '🟡'
            };
        if (_0x4a2277 > 0x1e)
            return {
                'bg': '#FF991F',
                'color': _0x5e914c(0xb9),
                'icon': '🟠'
            };
        return {
            'bg': _0x5e914c(0x139),
            'color': '#ffffff',
            'icon': '🔴'
        };
    }
    async function _0x22e132() {
        const _0x18bdac = _0x2bdaea;
        if (_0x2098af)
            return;
        const _0x3c01ab = location[_0x18bdac(0x161)][_0x18bdac(0x94)](/\/browse\/([^?#]+)/);
        if (!_0x3c01ab)
            return;
        const _0x30392a = _0x3c01ab[0x1];
        _0x2098af = !![];
        try {
            const _0x1cc0c8 = await fetch('/rest/api/2/issue/' + _0x30392a + _0x18bdac(0x80) + Date['now'](), {
                'headers': {
                    'Accept': 'application/json',
                    'Cache-Control': _0x18bdac(0x131),
                    'Pragma': _0x18bdac(0x131)
                },
                'cache': 'no-store',
                'credentials': _0x18bdac(0xaa)
            });
            if (!_0x1cc0c8['ok'])
                throw new Error(_0x18bdac(0x11f) + _0x1cc0c8[_0x18bdac(0x141)]);
            const _0xe1716a = await _0x1cc0c8['json']();
            if (!location[_0x18bdac(0x161)][_0x18bdac(0xdb)](_0x30392a))
                return;
            if (_0xe1716a && _0xe1716a[_0x18bdac(0x105)]) {
                const _0x78e29 = _0xe1716a[_0x18bdac(0x105)];
                let _0x1cebdb = null;
                if (_0x78e29[_0x18bdac(0xeb)] && typeof _0x78e29[_0x18bdac(0xeb)] === _0x18bdac(0xbd)) {
                    const _0x2d888f = _0x78e29[_0x18bdac(0xeb)][_0x18bdac(0x94)](/Created:\s*(\d{4})-(\d{2})-(\d{2})/i);
                    _0x2d888f && (_0x1cebdb = new Date(Date[_0x18bdac(0x13a)](parseInt(_0x2d888f[0x1]), parseInt(_0x2d888f[0x2]) - 0x1, parseInt(_0x2d888f[0x3]), 0xc, 0x0, 0x0)));
                }
                !_0x1cebdb && _0x78e29[_0x18bdac(0x12c)] && (_0x1cebdb = new Date(_0x78e29[_0x18bdac(0x12c)]));
                !_0x1cebdb && _0x78e29[_0x18bdac(0xd2)] && (_0x1cebdb = new Date(_0x78e29[_0x18bdac(0xd2)]));
                _0x13d179 = _0x1cebdb;
                if (_0x78e29['customfield_10701'])
                    _0x519535 = new Date(_0x78e29['customfield_10701']);
                else
                    _0x519535 = null;
                if (_0x78e29[_0x18bdac(0xe7)])
                    _0x4bae2e = new Date(_0x78e29[_0x18bdac(0xe7)]);
                else
                    _0x4bae2e = null;
                _0x392117 = _0x78e29['customfield_10602'] ? typeof _0x78e29[_0x18bdac(0x13d)] === 'string' ? _0x78e29[_0x18bdac(0x13d)] : _0x78e29[_0x18bdac(0x13d)][_0x18bdac(0x90)] : null, _0x39e610 = _0x78e29[_0x18bdac(0x121)] ? _0x78e29[_0x18bdac(0x121)][_0x18bdac(0x14b)](/\s*-\s*XO editing\s*$/i, '')[_0x18bdac(0x14b)](/\s*-\s*Professional standard\s*$/i, '')['replace'](/[<>:"\/\\|?*]/g, '')[_0x18bdac(0xf3)]() : null;
                const _0x51b0e1 = (_0x78e29[_0x18bdac(0x121)] || '')[_0x18bdac(0x9e)]();
                _0xb0e231 = _0x51b0e1[_0x18bdac(0xdb)](_0x18bdac(0x83)) || _0x51b0e1[_0x18bdac(0xdb)]('urcxo') || _0x51b0e1[_0x18bdac(0xdb)]('xo\x20editing');
                let _0x1cbfee = _0x78e29['customfield_10800'] ? _0x78e29[_0x18bdac(0xe4)][_0x18bdac(0x96)] || _0x78e29['customfield_10800']['value'] || _0x78e29[_0x18bdac(0xe4)] : 'Unassigned';
                _0x182bf4 = _0x26bed0(_0x1cbfee), _0x78e29[_0x18bdac(0x164)] && _0x78e29['assignee'][_0x18bdac(0x96)] ? (_0x1ab0f3 = _0x78e29[_0x18bdac(0x164)][_0x18bdac(0x96)], _0x161a85 = _0x26bed0(_0x1ab0f3)) : (_0x1ab0f3 = '', _0x161a85 = 'Unassigned'), _0x78e29[_0x18bdac(0x141)] && _0x78e29[_0x18bdac(0x141)][_0x18bdac(0xa8)] ? _0x50ddb1 = _0x78e29[_0x18bdac(0x141)]['name'][_0x18bdac(0xf3)]()[_0x18bdac(0x9e)]() : _0x50ddb1 = null;
            }
        } catch (_0x29e866) {
            console[_0x18bdac(0xe1)](_0x18bdac(0xee), _0x29e866);
        } finally {
            _0x2098af = ![];
        }
    }
    function _0x29378e() {
        const _0x210e0f = _0x2bdaea;
        return _0x50ddb1 === 'closed' || _0x50ddb1 === _0x210e0f(0x111) || _0x50ddb1 === _0x210e0f(0x122);
    }
    let _0xfc7070 = null, _0x28ec50 = null;
    function _0x28fbd4() {
        const _0x420103 = _0x2bdaea;
        if (!document[_0x420103(0x14d)])
            return;
        const _0x4dd868 = document[_0x420103(0x93)](_0x420103(0xc7));
        if (_0x4dd868) {
            if (_0x4dd868[_0x420103(0xea)]) {
                _0xfc7070 = _0x4dd868[_0x420103(0xea)];
                return;
            } else
                _0x4dd868[_0x420103(0xde)]();
        }
        const _0x481a15 = document[_0x420103(0x115)](_0x420103(0xfd));
        _0x481a15['id'] = _0x420103(0xc7), _0x481a15[_0x420103(0xc5)][_0x420103(0x14e)] = 'position:\x20fixed;\x20right:\x2020px;\x20bottom:\x2020px;\x20z-index:\x20999999;', document[_0x420103(0x14d)][_0x420103(0xd0)](_0x481a15), _0xfc7070 = _0x481a15['attachShadow']({ 'mode': _0x420103(0xab) });
        const _0x18b85b = document[_0x420103(0x115)](_0x420103(0xc5));
        _0x18b85b[_0x420103(0x162)] = _0x420103(0xd8), _0xfc7070[_0x420103(0xd0)](_0x18b85b);
        const _0x2ce6bb = document[_0x420103(0x115)](_0x420103(0xfd));
        _0x2ce6bb[_0x420103(0xc2)] = _0x420103(0xa9);
        const _0x29d61e = document[_0x420103(0x115)](_0x420103(0xfd));
        _0x29d61e['id'] = 'mr-oslo-clock', _0x29d61e[_0x420103(0xc2)] = _0x420103(0x99);
        const _0x1f1a1e = document[_0x420103(0x115)](_0x420103(0xb0));
        _0x1f1a1e[_0x420103(0xc2)] = _0x420103(0xad), _0x1f1a1e['innerText'] = '—', _0x1f1a1e[_0x420103(0x133)] = _0x420103(0xa7), _0x1f1a1e[_0x420103(0xd1)]('click', _0x394a01 => {
            const _0x2e2f7d = _0x420103;
            _0x394a01[_0x2e2f7d(0x8a)](), _0x2ce6bb[_0x2e2f7d(0x10c)][_0x2e2f7d(0xe9)]('minimized'), _0x1f1a1e[_0x2e2f7d(0x10f)] = _0x2ce6bb[_0x2e2f7d(0x10c)][_0x2e2f7d(0xf0)]('minimized') ? '🗖' : '—';
        }), _0x29d61e[_0x420103(0xd0)](_0x1f1a1e), _0x29d61e[_0x420103(0x14c)](_0x420103(0x10d), '\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-fill\x22\x20id=\x22mr-shift-fill\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22shift-text\x22\x20id=\x22mr-shift-text\x22>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-main\x22><span\x20class=\x22norway-flag\x22></span>\x20--:--</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20<div\x20class=\x22time-sub\x22></div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20</div>\x0a\x20\x20\x20\x20\x20\x20\x20\x20'), _0x2ce6bb[_0x420103(0xd0)](_0x29d61e);
        const _0x1f809b = document[_0x420103(0x115)](_0x420103(0xfd));
        _0x1f809b['className'] = _0x420103(0xb7);
        const _0x2d2053 = document[_0x420103(0x115)]('div');
        _0x2d2053[_0x420103(0xc2)] = _0x420103(0x15d), _0x2d2053[_0x420103(0xc0)] = _0x420103(0xa0);
        const _0x4231a9 = document[_0x420103(0x115)](_0x420103(0xfd));
        _0x4231a9['id'] = 'mr-timer', _0x4231a9[_0x420103(0xc2)] = _0x420103(0x124), _0x4231a9[_0x420103(0x10f)] = _0x420103(0x87), _0x2d2053[_0x420103(0xd0)](_0x4231a9), _0x1f809b['appendChild'](_0x2d2053);
        const _0x3c7829 = document[_0x420103(0x115)](_0x420103(0xfd));
        _0x3c7829[_0x420103(0xc2)] = 'stat-right', _0x3c7829['innerHTML'] = _0x420103(0xba);
        const _0x1a67d3 = document['createElement'](_0x420103(0xfd));
        _0x1a67d3['id'] = _0x420103(0x9d), _0x1a67d3[_0x420103(0xc2)] = _0x420103(0xa3), _0x1a67d3[_0x420103(0x133)] = 'Click\x20để\x20làm\x20rõ', _0x1a67d3['innerText'] = '--', _0x1a67d3['addEventListener'](_0x420103(0x100), _0x5c4223 => {
            const _0x21cb84 = _0x420103;
            _0x5c4223[_0x21cb84(0x8a)](), _0x1a67d3[_0x21cb84(0x10c)][_0x21cb84(0xe9)]('active-val');
        }), _0x3c7829[_0x420103(0xd0)](_0x1a67d3), _0x1f809b[_0x420103(0xd0)](_0x3c7829), _0x2ce6bb[_0x420103(0xd0)](_0x1f809b);
        const _0x387dd1 = document['createElement'](_0x420103(0xfd));
        _0x387dd1['className'] = 'progress-container', _0x387dd1[_0x420103(0x133)] = 'Click\x20để\x20Xem/Đóng\x20Timeline\x20(Tự\x20đóng\x20sau\x207s)', _0x387dd1[_0x420103(0xc0)] = _0x420103(0x156);
        const _0x129e1d = (_0x5606ef = ![]) => {
            const _0x377025 = _0x420103, _0x4f6db7 = _0xfc7070[_0x377025(0x93)](_0x377025(0xcf));
            if (_0x5606ef || _0x2ce6bb['classList'][_0x377025(0xf0)]('zoomed')) {
                _0x2ce6bb['classList'][_0x377025(0xde)](_0x377025(0xd3));
                if (_0x4f6db7)
                    _0x4f6db7[_0x377025(0xc5)]['display'] = _0x377025(0x12b);
                _0x28ec50 && (clearTimeout(_0x28ec50), _0x28ec50 = null);
            } else {
                _0x2ce6bb[_0x377025(0x10c)]['add'](_0x377025(0xd3));
                if (_0x4f6db7)
                    _0x4f6db7[_0x377025(0xc5)]['display'] = _0x377025(0x146);
                if (_0x28ec50)
                    clearTimeout(_0x28ec50);
                _0x28ec50 = setTimeout(() => {
                    _0x129e1d(!![]);
                }, 0x1b58);
            }
        };
        _0x387dd1['addEventListener'](_0x420103(0x100), _0x214473 => {
            const _0x12f722 = _0x420103;
            _0x214473[_0x12f722(0x8a)](), _0x129e1d();
        }), _0x2ce6bb[_0x420103(0xd0)](_0x387dd1);
        const _0x555383 = document[_0x420103(0x115)](_0x420103(0xfd));
        _0x555383[_0x420103(0xc2)] = _0x420103(0x10b);
        const _0x40a8e3 = _0x558d05('U', _0x420103(0x11e), () => _0x20d263(_0x420103(0xe2), ![]), () => _0x67d6ff('U:\x5cDelivery\x5cImage\x20Desk\x20Dropbox\x5cImageDesk\x20Delivery', ![]), () => _0x20d263(_0x420103(0xe2), !![])), _0x6fcafb = _0x558d05('Z', _0x420103(0x11e), () => _0x20d263('Z:\x5c01.Ursin\x20Photo', ![]), () => _0x67d6ff(_0x420103(0x9f), ![]), () => _0x20d263(_0x420103(0x9f), !![])), _0x55380c = _0x558d05('S', 'Click:\x20Form\x20Ngắn\x20|\x20Dbl-Click:\x20Form\x20Chi\x20Tiết', _0x95e4f1, _0x2eb879);
        _0x555383[_0x420103(0xd0)](_0x40a8e3), _0x555383[_0x420103(0xd0)](_0x6fcafb), _0x555383['appendChild'](_0x55380c), _0x2ce6bb['appendChild'](_0x555383), _0xfc7070['appendChild'](_0x2ce6bb);
    }
    function _0x558d05(_0x309a18, _0xa96e0b, _0x10cb55, _0x21b1e, _0x594065 = null) {
        const _0x4fc3c7 = _0x2bdaea, _0x5a457b = document['createElement'](_0x4fc3c7(0xb0));
        _0x5a457b[_0x4fc3c7(0xc2)] = _0x4fc3c7(0xf6), _0x5a457b[_0x4fc3c7(0xc0)] = _0x309a18, _0x5a457b['title'] = _0xa96e0b;
        let _0xa8e1bd = null;
        return _0x5a457b[_0x4fc3c7(0xd1)]('click', _0xfd70c1 => {
            _0xfd70c1['stopPropagation'](), _0xfd70c1['preventDefault']();
            if (_0xa8e1bd)
                clearTimeout(_0xa8e1bd);
            _0xa8e1bd = setTimeout(() => {
                _0x10cb55();
            }, 0xfa);
        }), _0x5a457b['addEventListener']('dblclick', _0x23387b => {
            const _0x43799d = _0x4fc3c7;
            _0x23387b['stopPropagation'](), _0x23387b[_0x43799d(0xa4)]();
            if (_0xa8e1bd)
                clearTimeout(_0xa8e1bd);
            _0x21b1e();
        }), _0x594065 && _0x5a457b['addEventListener']('contextmenu', _0xab9e22 => {
            const _0x11b878 = _0x4fc3c7;
            _0xab9e22['stopPropagation'](), _0xab9e22[_0x11b878(0xa4)](), _0x594065();
        }), _0x5a457b;
    }
    function _0x235adc(_0x4ef885, _0x188db5 = ![]) {
        const _0xaa8569 = _0x2bdaea;
        if (!_0x13d179)
            return null;
        let _0x370f81 = [_0x4ef885];
        const _0x616865 = _0x108d1d(_0x13d179);
        _0x370f81[_0xaa8569(0x85)](_0x616865[_0xaa8569(0x158)]), _0x370f81[_0xaa8569(0x85)](_0x616865[_0xaa8569(0x7f)]), _0x370f81['push'](_0x616865[_0xaa8569(0xbf)]);
        if (_0x392117)
            _0x370f81[_0xaa8569(0x85)](_0x392117);
        if (_0x39e610 && !_0x188db5)
            _0x370f81[_0xaa8569(0x85)](_0x39e610);
        return _0x370f81[_0xaa8569(0xf8)]('\x5c');
    }
    function _0x20d263(_0x2e1c01, _0x16e2d7 = ![]) {
        const _0x76349 = _0x2bdaea, _0x328052 = _0x235adc(_0x2e1c01, _0x16e2d7);
        if (!_0x328052)
            return;
        const _0x1920d3 = /OPR\//i['test'](navigator['userAgent']) || /Opera/i['test'](navigator['userAgent']);
        if (_0x1920d3) {
            const _0x47475e = document['createElement']('a');
            _0x47475e[_0x76349(0x157)] = _0x76349(0xed) + encodeURIComponent(_0x328052), _0x47475e['target'] = _0x76349(0x125), _0x47475e[_0x76349(0xf2)] = _0x76349(0x166), document[_0x76349(0xc1)][_0x76349(0xd0)](_0x47475e), _0x47475e[_0x76349(0x100)](), setTimeout(() => _0x47475e[_0x76349(0xde)](), 0x1f4);
        } else {
            let _0x22d0ab = document[_0x76349(0x93)](_0x76349(0x160));
            !_0x22d0ab && (_0x22d0ab = document[_0x76349(0x115)](_0x76349(0xb5)), _0x22d0ab['id'] = _0x76349(0x160), _0x22d0ab[_0x76349(0xc5)][_0x76349(0x10e)] = _0x76349(0x12b), document['body'][_0x76349(0xd0)](_0x22d0ab)), _0x22d0ab['src'] = _0x76349(0xed) + encodeURIComponent(_0x328052);
        }
        _0x5934bf(_0x76349(0x88));
    }
    function _0x67d6ff(_0xe832e0, _0x512e14 = ![]) {
        const _0x4bc606 = _0x2bdaea, _0x53bcec = _0x235adc(_0xe832e0, _0x512e14);
        _0x53bcec && navigator[_0x4bc606(0xce)]['writeText'](_0x53bcec)[_0x4bc606(0x128)](() => _0x5934bf(_0x4bc606(0x108)));
    }
    function _0x95e4f1() {
        const _0x144a87 = _0x2bdaea;
        let _0x27c60a = _0x144a87(0xb6), _0xcb8379 = '🟢';
        if (_0x519535) {
            const _0x401af8 = _0x108d1d(_0x519535);
            let _0x4ac81a = Math[_0x144a87(0x98)]((_0x519535[_0x144a87(0xb1)]() - Date[_0x144a87(0x84)]()) / 0xea60), _0x5af640 = _0x4ac81a < 0x0 ? 0x0 : _0x4ac81a, _0x496cd2 = Math[_0x144a87(0x98)](_0x5af640 / 0x3c), _0x3a366d = _0x5af640 % 0x3c, _0x55a716 = '(' + (_0x496cd2 > 0x0 ? _0x496cd2 + 'h\x20' : '') + _0x3a366d + _0x144a87(0x118);
            if (_0x5af640 > 0x3c)
                _0xcb8379 = '🟢';
            else {
                if (_0x5af640 > 0x1e)
                    _0xcb8379 = '🟡';
                else
                    _0xcb8379 = '🔴';
            }
            _0x27c60a = _0x401af8[_0x144a87(0x91)] + ':' + _0x401af8[_0x144a87(0xae)] + '\x20' + _0x55a716;
        }
        navigator[_0x144a87(0xce)][_0x144a87(0xd7)](location['href'] + _0x144a87(0x16a) + _0x27c60a + '\x20' + _0xcb8379)[_0x144a87(0x128)](() => _0x5934bf('Copied\x20Simple\x20Slack!'));
    }
    function _0x2eb879() {
        const _0x5766a8 = _0x2bdaea, _0x1a86cb = _0x392117 ? _0x392117 : 'N/A';
        let _0x152520 = 'N/A', _0x7a6d1c = 'N/A', _0x5edc59 = '🟢';
        if (_0x519535) {
            const _0x5e27b3 = _0x108d1d(_0x519535);
            let _0x2f8cfd = Math['floor']((_0x519535[_0x5766a8(0xb1)]() - Date[_0x5766a8(0x84)]()) / 0xea60), _0x358ad9 = _0x2f8cfd < 0x0 ? 0x0 : _0x2f8cfd, _0x3d19c8 = Math[_0x5766a8(0x98)](_0x358ad9 / 0x3c), _0xfff1d = _0x358ad9 % 0x3c, _0x4fe522 = '(' + (_0x3d19c8 > 0x0 ? _0x3d19c8 + 'h\x20' : '') + _0xfff1d + _0x5766a8(0x118), _0x2a5fb5 = _0x5766a8(0xe5) + (_0x3d19c8 > 0x0 ? _0x3d19c8 + 'h\x20' : '') + _0xfff1d + _0x5766a8(0x92);
            if (_0x358ad9 > 0x3c)
                _0x5edc59 = '🟢';
            else {
                if (_0x358ad9 > 0x1e)
                    _0x5edc59 = '🟡';
                else
                    _0x5edc59 = '🔴';
            }
            _0x152520 = _0x5e27b3[_0x5766a8(0x91)] + ':' + _0x5e27b3['minute'] + '\x20' + _0x4fe522 + ',\x20' + _0x5e27b3[_0x5766a8(0xbf)] + '/' + _0x5e27b3[_0x5766a8(0x7f)] + '/' + _0x5e27b3[_0x5766a8(0x158)], _0x7a6d1c = _0x5e27b3[_0x5766a8(0x91)] + ':' + _0x5e27b3[_0x5766a8(0xae)] + '\x20' + _0x2a5fb5 + ',\x20' + _0x5e27b3[_0x5766a8(0xbf)] + '/' + _0x5e27b3[_0x5766a8(0x7f)] + '/' + _0x5e27b3[_0x5766a8(0x158)];
        }
        const _0x4d2eb4 = _0x5766a8(0xf9) + _0x161a85 + _0x5766a8(0x11b) + location[_0x5766a8(0x157)] + ',\x20' + _0x1a86cb + _0x5766a8(0x95) + _0x152520 + '\x20' + _0x5edc59 + _0x5766a8(0x123), _0x2dc1c1 = _0x5766a8(0xf9) + _0x161a85 + _0x5766a8(0x117) + location[_0x5766a8(0x157)] + '\x22>' + location[_0x5766a8(0x157)] + _0x5766a8(0xbb) + _0x1a86cb + _0x5766a8(0xc9) + _0x7a6d1c + '\x20' + _0x5edc59 + _0x5766a8(0x150);
        try {
            const _0x3f9007 = new ClipboardItem({
                'text/plain': new Blob([_0x4d2eb4], { 'type': _0x5766a8(0xcc) }),
                'text/html': new Blob([_0x2dc1c1], { 'type': _0x5766a8(0x130) })
            });
            navigator[_0x5766a8(0xce)][_0x5766a8(0xc6)]([_0x3f9007])[_0x5766a8(0x128)](() => _0x5934bf(_0x5766a8(0x15b)));
        } catch (_0x34dae5) {
            navigator[_0x5766a8(0xce)][_0x5766a8(0xd7)](_0x4d2eb4), _0x5934bf(_0x5766a8(0x15b));
        }
    }
    function _0x5934bf(_0x21a59a) {
        const _0x1c4697 = _0x2bdaea;
        if (!_0xfc7070)
            return;
        let _0x45c3a2 = document['createElement'](_0x1c4697(0xfd));
        _0x45c3a2[_0x1c4697(0x10f)] = _0x21a59a, _0x45c3a2[_0x1c4697(0xc5)][_0x1c4697(0x14e)] = _0x1c4697(0x119), _0xfc7070['appendChild'](_0x45c3a2), setTimeout(() => {
            const _0x28f2f0 = _0x1c4697;
            _0x45c3a2[_0x28f2f0(0xc5)][_0x28f2f0(0x116)] = _0x28f2f0(0xfb), _0x45c3a2[_0x28f2f0(0xc5)][_0x28f2f0(0x9c)] = '1';
        }, 0xa), setTimeout(() => {
            const _0x3ef2d = _0x1c4697;
            _0x45c3a2[_0x3ef2d(0xc5)][_0x3ef2d(0x9c)] = '0', _0x45c3a2[_0x3ef2d(0xc5)][_0x3ef2d(0x116)] = _0x3ef2d(0xca), setTimeout(() => _0x45c3a2['remove'](), 0x12c);
        }, 0x7d0);
    }
    function _0x3a117e(_0x165ecb) {
        const _0xbd5284 = _0x2bdaea;
        if (_0x1befd8[_0xbd5284(0xdc)] === _0x165ecb) {
            let _0x2be113 = document[_0xbd5284(0x120)](_0xbd5284(0x110));
            if (_0x2be113 && _0x2be113['href'] === _0x1befd8[_0xbd5284(0x147)])
                return;
        }
        const _0x3f851e = document['createElement'](_0xbd5284(0x169));
        _0x3f851e['height'] = 0x40, _0x3f851e[_0xbd5284(0xec)] = 0x40;
        const _0x437f40 = _0x3f851e[_0xbd5284(0x154)]('2d');
        _0x437f40[_0xbd5284(0x167)] = '55px\x20sans-serif', _0x437f40[_0xbd5284(0x13c)](_0x165ecb, 0x0, 0x37);
        const _0x551dfc = _0x3f851e['toDataURL']();
        let _0x1df883 = document['querySelector'](_0xbd5284(0x110));
        !_0x1df883 && (_0x1df883 = document[_0xbd5284(0x115)](_0xbd5284(0x151)), _0x1df883[_0xbd5284(0xf2)] = _0xbd5284(0x152), document[_0xbd5284(0x142)][_0xbd5284(0xd0)](_0x1df883)), _0x1df883['type'] = _0xbd5284(0x15a), _0x1df883['href'] = _0x551dfc, _0x1befd8[_0xbd5284(0xdc)] = _0x165ecb, _0x1befd8[_0xbd5284(0x147)] = _0x551dfc;
    }
    function _0x3027d2() {
        const _0x88a178 = _0x2bdaea;
        if (_0x1befd8[_0x88a178(0xdc)] === _0x88a178(0x135))
            return;
        let _0x1656e8 = document[_0x88a178(0x120)]('link[rel*=\x27icon\x27]');
        if (_0x1656e8)
            _0x1656e8['href'] = _0x88a178(0x86);
        _0x1befd8[_0x88a178(0xdc)] = _0x88a178(0x135), _0x1befd8[_0x88a178(0x147)] = _0x88a178(0x86);
    }
    function _0x798273(_0x4e5c85, _0x289f1e) {
        const _0x452afc = _0x2bdaea, _0x1b9b00 = _0x392117 ? '[' + _0x392117 + ']\x20' : '', _0x2c6e0f = _0x39e610 ? _0x39e610 : _0x452afc(0xb6);
        GM_notification({
            'title': _0x289f1e + '\x20Deadline\x20in\x20' + _0x4e5c85 + 'm!',
            'text': _0x452afc(0x163) + _0x1b9b00 + _0x2c6e0f + _0x452afc(0x148) + _0x182bf4 + _0x452afc(0xc8) + _0x161a85,
            'timeout': 0x2710
        });
    }
    function _0x56b290(_0x5713b3) {
        const _0x4fea03 = _0x2bdaea;
        if (_0x5713b3 === 0x0)
            return '0m';
        let _0x1a195c = _0x5713b3 < 0x0 ? '-' : '', _0x2f0a6a = Math['abs'](_0x5713b3), _0x11e1f9 = Math[_0x4fea03(0x98)](_0x2f0a6a / 0x3c), _0x389be7 = _0x2f0a6a % 0x3c;
        return _0x1a195c + (_0x11e1f9 > 0x0 ? _0x11e1f9 + 'h\x20' : '') + (_0x389be7 + 'm');
    }
    function _0x28a716(_0x44779f) {
        const _0x4c5edd = _0x2bdaea;
        if (!_0xfc7070)
            return;
        const _0x9bdeae = _0xfc7070['querySelector']('.progress-container'), _0x3c32cc = _0xfc7070[_0x4c5edd(0x93)]('track-1'), _0x174759 = _0xfc7070[_0x4c5edd(0x93)]('track-2'), _0xbc86b5 = _0xfc7070[_0x4c5edd(0x93)]('mr-fill-1'), _0x450993 = _0xfc7070['getElementById'](_0x4c5edd(0x129)), _0xc6c6bd = _0xfc7070[_0x4c5edd(0x93)](_0x4c5edd(0x165)), _0x37ceb6 = _0xfc7070[_0x4c5edd(0x93)]('det-deadline'), _0x24b542 = _0xfc7070[_0x4c5edd(0x93)](_0x4c5edd(0x168)), _0x28d0c6 = _0xfc7070[_0x4c5edd(0x93)](_0x4c5edd(0xda));
        if (!_0xbc86b5 || !_0x9bdeae)
            return;
        if (!_0x519535 || !_0x4bae2e || !_0x44779f) {
            _0xbc86b5['style'][_0x4c5edd(0xec)] = '0%', _0x450993[_0x4c5edd(0xc5)][_0x4c5edd(0xec)] = '0%', _0x9bdeae[_0x4c5edd(0xc5)][_0x4c5edd(0x10e)] = _0x4c5edd(0x82);
            return;
        }
        const _0x468592 = _0x519535[_0x4c5edd(0xb1)](), _0x2d38ec = _0x4bae2e['getTime'](), _0x383569 = _0x44779f;
        if (_0x24b542) {
            const _0x1ac2ff = _0x108d1d(_0x4bae2e);
            _0x24b542[_0x4c5edd(0x10f)] = _0x1ac2ff[_0x4c5edd(0x91)] + ':' + _0x1ac2ff['minute'];
        }
        if (_0x28d0c6) {
            const _0x59e792 = _0x108d1d(_0x519535);
            _0x28d0c6[_0x4c5edd(0x10f)] = _0x59e792[_0x4c5edd(0x91)] + ':' + _0x59e792[_0x4c5edd(0xae)];
        }
        const _0x458f5b = Math[_0x4c5edd(0x98)]((_0x468592 - _0x383569) / 0xea60), _0x38bcd7 = Math['floor']((_0x2d38ec - _0x383569) / 0xea60);
        if (_0x458f5b < 0x0) {
            _0x9bdeae['style']['display'] = _0x4c5edd(0x12b);
            return;
        } else
            _0x9bdeae[_0x4c5edd(0xc5)]['display'] = _0x4c5edd(0x82);
        _0xc6c6bd && _0x37ceb6 && (_0xc6c6bd[_0x4c5edd(0x10f)] = _0x38bcd7 >= 0x0 ? _0x56b290(_0x38bcd7) : _0x4c5edd(0x104) + _0x56b290(Math[_0x4c5edd(0x11d)](_0x38bcd7)), _0x37ceb6[_0x4c5edd(0x10f)] = _0x56b290(_0x458f5b));
        let _0x15db2a = _0xb0e231 === !![];
        if (!_0x15db2a && _0x13d179 && _0x519535) {
            const _0x42dfaa = (_0x519535[_0x4c5edd(0xb1)]() - _0x13d179[_0x4c5edd(0xb1)]()) / 0x36ee80;
            _0x42dfaa >= 23.9 && (_0x15db2a = !![]);
        }
        const _0x357aca = 0xc * 0x36ee80;
        let _0x2ac77f, _0x406ccf, _0x102a3d, _0x235c68;
        if (_0x15db2a) {
            _0x174759[_0x4c5edd(0xc5)]['display'] = _0x4c5edd(0x82), _0x3c32cc[_0x4c5edd(0x133)] = _0x4c5edd(0xc3), _0x174759['title'] = _0x4c5edd(0xb2), _0x2ac77f = _0x468592 - 0x18 * 0x36ee80, _0x406ccf = _0x468592 - 0xc * 0x36ee80, _0x102a3d = _0x468592 - 0xc * 0x36ee80, _0x235c68 = _0x468592;
            let _0x168c99 = (_0x383569 - _0x2ac77f) / _0x357aca * 0x64;
            _0xbc86b5[_0x4c5edd(0xc5)][_0x4c5edd(0xec)] = Math[_0x4c5edd(0x106)](0x0, Math[_0x4c5edd(0x101)](0x64, _0x168c99)) + '%';
            let _0x262568 = (_0x383569 - _0x102a3d) / _0x357aca * 0x64;
            _0x450993[_0x4c5edd(0xc5)]['width'] = Math[_0x4c5edd(0x106)](0x0, Math[_0x4c5edd(0x101)](0x64, _0x262568)) + '%';
        } else {
            _0x174759[_0x4c5edd(0xc5)][_0x4c5edd(0x10e)] = _0x4c5edd(0x12b), _0x3c32cc[_0x4c5edd(0x133)] = '12h\x20->\x200h\x20trước\x20Deadline', _0x2ac77f = _0x468592 - 0xc * 0x36ee80, _0x406ccf = _0x468592, _0x102a3d = null, _0x235c68 = null;
            let _0x9d85d7 = (_0x383569 - _0x2ac77f) / _0x357aca * 0x64;
            _0xbc86b5[_0x4c5edd(0xc5)]['width'] = Math[_0x4c5edd(0x106)](0x0, Math[_0x4c5edd(0x101)](0x64, _0x9d85d7)) + '%', _0x450993[_0x4c5edd(0xc5)]['width'] = '0%';
        }
        function _0x127ca7(_0x43a772, _0x3cbca8) {
            const _0x2727c8 = _0x4c5edd, _0x3fb9e5 = _0xfc7070['getElementById'](_0x43a772);
            if (!_0x3fb9e5)
                return;
            if (_0x3cbca8 >= _0x2ac77f && _0x3cbca8 <= _0x406ccf)
                _0x3c32cc[_0x2727c8(0xd0)](_0x3fb9e5), _0x3fb9e5[_0x2727c8(0xc5)][_0x2727c8(0x10e)] = _0x2727c8(0x82), _0x3fb9e5[_0x2727c8(0xc5)][_0x2727c8(0xa2)] = (_0x3cbca8 - _0x2ac77f) / _0x357aca * 0x64 + '%';
            else
                _0x15db2a && _0x3cbca8 > _0x102a3d && _0x3cbca8 <= _0x235c68 ? (_0x174759[_0x2727c8(0xd0)](_0x3fb9e5), _0x3fb9e5[_0x2727c8(0xc5)]['display'] = _0x2727c8(0x82), _0x3fb9e5[_0x2727c8(0xc5)][_0x2727c8(0xa2)] = (_0x3cbca8 - _0x102a3d) / _0x357aca * 0x64 + '%') : _0x3fb9e5[_0x2727c8(0xc5)][_0x2727c8(0x10e)] = _0x2727c8(0x12b);
        }
        _0x127ca7(_0x4c5edd(0x134), _0x2d38ec), _0x127ca7('mr-marker-deadline', _0x468592), _0x127ca7(_0x4c5edd(0x153), _0x2d38ec - 0x36ee80), _0x127ca7(_0x4c5edd(0x143), _0x468592 - 0x1b7740);
        const _0x428cb8 = Math[_0x4c5edd(0x98)]((_0x2d38ec - _0x383569) / 0xea60);
        let _0x2fc859 = _0x4c5edd(0x12d);
        if (_0x458f5b <= 0x1e)
            _0x2fc859 = _0x4c5edd(0x139);
        else {
            if (_0x428cb8 > 0x3c)
                _0x2fc859 = _0x4c5edd(0x132);
            else {
                if (_0x428cb8 >= 0x0)
                    _0x2fc859 = _0x4c5edd(0xaf);
            }
        }
        _0xbc86b5[_0x4c5edd(0xc5)]['background'] = _0x2fc859, _0x450993[_0x4c5edd(0xc5)][_0x4c5edd(0x13e)] = _0x2fc859;
    }
    function _0x6020d5() {
        const _0x31ab26 = _0x2bdaea;
        if (!_0xfc7070)
            return;
        const _0x5d4c88 = _0xfc7070[_0x31ab26(0x93)](_0x31ab26(0x9d));
        if (!_0x5d4c88)
            return;
        let _0x307070 = _0x5d4c88[_0x31ab26(0x120)](_0x31ab26(0x103));
        !_0x307070 && (_0x5d4c88[_0x31ab26(0xc0)] = _0x31ab26(0xc4), _0x307070 = _0x5d4c88['querySelector']('.gap-val'));
        if (!_0x519535 || !_0x4bae2e) {
            _0x307070[_0x31ab26(0x10f)] = '--', _0x5d4c88[_0x31ab26(0xc5)][_0x31ab26(0x13e)] = _0x31ab26(0x155), _0x5d4c88[_0x31ab26(0xc5)][_0x31ab26(0x97)] = 'var(--text-primary)';
            return;
        }
        const _0x1aa686 = Math[_0x31ab26(0x98)]((_0x519535 - _0x4bae2e) / 0xea60);
        let _0x57114b = _0x31ab26(0x139), _0x247b5b = _0x31ab26(0x137);
        if (_0x1aa686 > 0x78)
            _0x57114b = _0x31ab26(0x132), _0x247b5b = _0x31ab26(0x137);
        else {
            if (_0x1aa686 > 0x3c)
                _0x57114b = _0x31ab26(0xaf), _0x247b5b = '#172B4D';
            else
                _0x1aa686 > 0x1e && (_0x57114b = '#FF991F', _0x247b5b = _0x31ab26(0xb9));
        }
        let _0x44e5d6 = Math['floor'](_0x1aa686 / 0x3c);
        _0x307070['innerText'] = _0x1aa686 >= 0x3c ? _0x44e5d6 + 'h+' : _0x1aa686 + 'm', _0x5d4c88[_0x31ab26(0xc5)][_0x31ab26(0x13e)] = _0x57114b, _0x5d4c88['style']['color'] = _0x247b5b;
    }
    function _0xe163ef(_0x5e8e1d) {
        const _0x3ec483 = _0x2bdaea;
        if (!_0xfc7070)
            return;
        const _0x2dc6d7 = _0xfc7070['getElementById'](_0x3ec483(0x126)), _0x84bd31 = _0x29378e();
        if (_0x5e8e1d === null) {
            _0x2dc6d7 && (_0x2dc6d7[_0x3ec483(0xc0)] = _0x3ec483(0xd4), _0x2dc6d7[_0x3ec483(0xc5)][_0x3ec483(0x13e)] = _0x3ec483(0x155), _0x2dc6d7[_0x3ec483(0xc5)][_0x3ec483(0x97)] = _0x3ec483(0x14a));
            _0x3027d2(), _0x4e1b80 = 0x0, _0x3ecf8f = 0x0;
            return;
        }
        const _0x65143a = _0x5e8e1d < 0x0 ? 0x0 : _0x5e8e1d, _0x335239 = _0x56e8ad(_0x65143a);
        if (_0x2dc6d7) {
            if (_0x84bd31) {
                _0x2dc6d7['innerText'] = _0x3ec483(0xf4);
                const _0x16a33b = _0xfc7070[_0x3ec483(0x145)][_0x3ec483(0x10c)]['contains'](_0x3ec483(0x109));
                _0x2dc6d7[_0x3ec483(0xc5)][_0x3ec483(0x13e)] = _0x16a33b ? '#1D2A43' : _0x3ec483(0x127), _0x2dc6d7[_0x3ec483(0xc5)][_0x3ec483(0x97)] = _0x16a33b ? '#579DFF' : _0x3ec483(0x16b);
            } else
                _0x2dc6d7[_0x3ec483(0x10f)] = _0x65143a <= 0x0 ? 'Closed' : _0x56b290(_0x65143a), _0x2dc6d7[_0x3ec483(0xc5)][_0x3ec483(0x13e)] = _0x335239['bg'], _0x2dc6d7[_0x3ec483(0xc5)][_0x3ec483(0x97)] = _0x335239[_0x3ec483(0x97)];
        }
        let _0x5e4934 = document[_0x3ec483(0x133)][_0x3ec483(0x14b)](/^(?:✅|☑️|🔵|🟢|⏳|🟡|🟠|🔴|⏰|🆘|💥|\[-?(?:\d+h\s*)?\d+m\]|\[-?\d+m\]|\[Closed\]|\s|\uFE0F|\u200D)+/gu, '')[_0x3ec483(0xf3)](), _0x30d47d = '[' + (_0x84bd31 ? _0x3ec483(0xf4) : _0x56b290(_0x65143a)) + ']\x20' + _0x5e4934;
        if (document[_0x3ec483(0x133)] !== _0x30d47d)
            document[_0x3ec483(0x133)] = _0x30d47d;
        if (_0x84bd31) {
            _0x3a117e('🔵'), _0x4e1b80 = 0x0, _0x3ecf8f = 0x0;
            return;
        }
        let _0x5a0eac = 0x0;
        if (_0x65143a <= 0x14 && _0x65143a > 0x0)
            _0x5a0eac = 0x3;
        else {
            if (_0x65143a <= 0x3c && _0x65143a > 0x14)
                _0x5a0eac = 0x1;
        }
        if (_0x5a0eac > 0x0) {
            if (_0x3d8a15)
                _0x3027d2();
            else
                _0x3a117e(_0x335239[_0x3ec483(0x159)]);
            _0x4e1b80 = _0x5a0eac;
            try {
                _0x4fc421 && _0x1ab0f3[_0x3ec483(0xdb)](_0x4fc421) && _0x3ecf8f !== _0x5a0eac && (_0x798273(_0x65143a, _0x335239['icon']), _0x3ecf8f = _0x5a0eac);
            } catch (_0x3ab904) {
            }
        } else
            _0x3a117e(_0x335239[_0x3ec483(0x159)]), _0x4e1b80 = 0x0, _0x3ecf8f = 0x0;
    }
    function _0x574518() {
        const _0x5cee1f = _0x2bdaea, _0x2832e0 = document[_0x5cee1f(0x93)]('mervyn-shadow-host');
        if (!_0x2832e0)
            return;
        const _0x2c5c45 = document['documentElement'], _0x4f2dd0 = _0x2c5c45['getAttribute']('data-color-mode') || _0x2c5c45[_0x5cee1f(0x10a)](_0x5cee1f(0xa6));
        let _0x59260f = ![];
        if (_0x4f2dd0 === 'dark')
            _0x59260f = !![];
        else {
            if (_0x4f2dd0 === _0x5cee1f(0xb3))
                _0x59260f = ![];
            else
                _0x59260f = window[_0x5cee1f(0x8f)] && window[_0x5cee1f(0x8f)](_0x5cee1f(0xf7))[_0x5cee1f(0x13b)];
        }
        if (_0x59260f)
            _0x2832e0[_0x5cee1f(0x10c)][_0x5cee1f(0x13f)](_0x5cee1f(0x109));
        else
            _0x2832e0[_0x5cee1f(0x10c)][_0x5cee1f(0xde)](_0x5cee1f(0x109));
    }
    function _0x12cbbb() {
        const _0x2a1e7d = _0x2bdaea;
        try {
            _0x3d8a15 = !_0x3d8a15;
            if (location[_0x2a1e7d(0x157)] !== _0x3f9c72) {
                _0x3f9c72 = location[_0x2a1e7d(0x157)], _0x13d179 = null, _0x519535 = null, _0x4bae2e = null, _0x392117 = null, _0x39e610 = null, _0xb0e231 = null, _0x182bf4 = _0x2a1e7d(0x8b), _0x161a85 = _0x2a1e7d(0x8b), _0x1ab0f3 = '', _0x50ddb1 = null, _0x3e2524 = 0x0, _0x4e1b80 = 0x0, _0x3ecf8f = 0x0, _0x3027d2();
                let _0x415104 = document[_0x2a1e7d(0x133)]['replace'](/^(?:✅|☑️|🔵|🟢|⏳|🟡|🟠|🔴|⏰|🆘|💥|\[-?(?:\d+h\s*)?\d+m\]|\[-?\d+m\]|\[Closed\]|\s|\uFE0F|\u200D)+/gu, '')[_0x2a1e7d(0xf3)]();
                document[_0x2a1e7d(0x133)] = _0x415104;
                if (_0xfc7070) {
                    const _0x235c18 = _0xfc7070['getElementById'](_0x2a1e7d(0x126));
                    _0x235c18 && (_0x235c18[_0x2a1e7d(0x10f)] = 'Loading...', _0x235c18[_0x2a1e7d(0xc5)][_0x2a1e7d(0x13e)] = _0x2a1e7d(0x155), _0x235c18['style']['color'] = _0x2a1e7d(0x14a));
                    const _0x2900c5 = _0xfc7070[_0x2a1e7d(0x93)](_0x2a1e7d(0x15c)), _0x13158d = _0xfc7070[_0x2a1e7d(0x93)](_0x2a1e7d(0x129)), _0x581e13 = _0xfc7070[_0x2a1e7d(0x93)]('mr-progress-marker'), _0x533ae8 = _0xfc7070[_0x2a1e7d(0x93)](_0x2a1e7d(0x153)), _0xb17b0 = _0xfc7070['getElementById'](_0x2a1e7d(0xe8)), _0x5475c1 = _0xfc7070[_0x2a1e7d(0x120)](_0x2a1e7d(0xcd));
                    if (_0x2900c5)
                        _0x2900c5[_0x2a1e7d(0xc5)][_0x2a1e7d(0xec)] = '0%';
                    if (_0x13158d)
                        _0x13158d['style'][_0x2a1e7d(0xec)] = '0%';
                    if (_0x581e13)
                        _0x581e13['style'][_0x2a1e7d(0x10e)] = _0x2a1e7d(0x12b);
                    if (_0x533ae8)
                        _0x533ae8[_0x2a1e7d(0xc5)]['display'] = _0x2a1e7d(0x12b);
                    if (_0xb17b0)
                        _0xb17b0[_0x2a1e7d(0xc5)][_0x2a1e7d(0x10e)] = _0x2a1e7d(0x12b);
                    if (_0x5475c1)
                        _0x5475c1['style'][_0x2a1e7d(0x10e)] = _0x2a1e7d(0x82);
                    const _0x498ef1 = _0xfc7070['getElementById'](_0x2a1e7d(0xfc));
                    if (_0x498ef1)
                        _0x498ef1['style'][_0x2a1e7d(0xec)] = '0%';
                    const _0x7ef5a5 = _0xfc7070[_0x2a1e7d(0x93)]('mr-shift-text');
                    if (_0x7ef5a5)
                        _0x7ef5a5[_0x2a1e7d(0xc0)] = _0x2a1e7d(0x89);
                    const _0x73bbfd = _0xfc7070[_0x2a1e7d(0x120)]('.panel');
                    if (_0x73bbfd)
                        _0x73bbfd[_0x2a1e7d(0x10c)]['remove'](_0x2a1e7d(0xd3));
                    _0x28ec50 && (clearTimeout(_0x28ec50), _0x28ec50 = null);
                    const _0x3ca9f3 = _0xfc7070[_0x2a1e7d(0x93)]('mr-progress-details');
                    if (_0x3ca9f3)
                        _0x3ca9f3[_0x2a1e7d(0xc5)][_0x2a1e7d(0x10e)] = 'none';
                }
            }
            const _0x4a24fe = Date[_0x2a1e7d(0x84)](), _0x2e0e5c = new Date(new Date(_0x4a24fe)[_0x2a1e7d(0x136)](_0x2a1e7d(0x16c), { 'timeZone': _0x2a1e7d(0xbc) }));
            location[_0x2a1e7d(0x161)][_0x2a1e7d(0xdb)](_0x2a1e7d(0x11a)) && _0x4a24fe - _0x3e2524 > 0x9c4 && (_0x22e132(), _0x3e2524 = _0x4a24fe);
            if (location[_0x2a1e7d(0x161)][_0x2a1e7d(0xdb)](_0x2a1e7d(0x11a))) {
                _0x28fbd4(), _0x574518();
                if (_0xfc7070) {
                    const _0x4e5e7e = _0xfc7070['getElementById'](_0x2a1e7d(0x12a)), _0x475ca1 = _0xfc7070['getElementById'](_0x2a1e7d(0xfc));
                    if (_0x4e5e7e && _0x475ca1) {
                        const _0x44c1ff = _0x2e0e5c[_0x2a1e7d(0xb4)](_0x2a1e7d(0x16c), {
                                'hour12': ![],
                                'hour': _0x2a1e7d(0xa5),
                                'minute': _0x2a1e7d(0xa5)
                            }), _0x50d595 = _0x26974d();
                        _0x4e5e7e[_0x2a1e7d(0xc0)] = _0x2a1e7d(0x149) + _0x44c1ff + _0x2a1e7d(0xf1) + _0x50d595['label'] + ']\x20⏱\x20' + _0x50d595[_0x2a1e7d(0xd6)] + '</div>', _0x475ca1['style'][_0x2a1e7d(0xec)] = _0x50d595['pct'] + '%';
                        if (_0x50d595[_0x2a1e7d(0xe0)] > 0x5a)
                            _0x475ca1['style']['background'] = _0x2a1e7d(0x15e);
                        else
                            _0x475ca1[_0x2a1e7d(0xc5)][_0x2a1e7d(0x13e)] = 'rgba(34,\x20160,\x20107,\x200.5)';
                    }
                }
                if (_0x519535) {
                    const _0x2b2f24 = Math[_0x2a1e7d(0x98)]((_0x519535['getTime']() - _0x4a24fe) / 0xea60);
                    _0xe163ef(_0x2b2f24), _0x6020d5(), _0x28a716(_0x4a24fe);
                } else
                    _0xe163ef(null);
            } else {
                const _0x51386a = document[_0x2a1e7d(0x93)](_0x2a1e7d(0xc7));
                if (_0x51386a)
                    _0x51386a[_0x2a1e7d(0xde)]();
                _0xfc7070 = null, _0x3027d2();
            }
        } catch (_0x4a5b5f) {
            console[_0x2a1e7d(0x16d)](_0x2a1e7d(0xf5), _0x4a5b5f);
        }
        _0x4881ac = setTimeout(_0x12cbbb, 0x3e8);
    }
    async function _0x55ed9f() {
        const _0x59ee23 = _0x2bdaea;
        try {
            const _0x41b950 = await fetch(_0x59ee23(0x8d), {
                'headers': { 'Accept': 'application/json' },
                'credentials': 'same-origin'
            });
            if (_0x41b950['ok']) {
                const _0x2b37ce = await _0x41b950[_0x59ee23(0xfe)]();
                _0x2b37ce && _0x2b37ce[_0x59ee23(0x96)] && (_0x4fc421 = _0x2b37ce[_0x59ee23(0x96)], /^e[-\s]/i[_0x59ee23(0x14f)](_0x4fc421) ? (console[_0x59ee23(0xe3)](_0x59ee23(0x107) + _0x4fc421), _0x12cbbb()) : console[_0x59ee23(0xe1)](_0x59ee23(0xa1)));
            }
        } catch (_0x3bc03d) {
            console[_0x59ee23(0x16d)](_0x59ee23(0xcb), _0x3bc03d);
        }
    }
    _0x55ed9f();
}()));
