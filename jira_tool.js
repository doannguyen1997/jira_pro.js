// ==UserScript==
// @name         Jira Tool Pro (Triple Buttons & Smart Slack)
// @namespace    http://tampermonkey.net/
// @version      6.40
// @description  Bản 6.40: Bỏ ký tự @ trước tên Assignee trong form Slack.
// @match        *://kolbiss.jira.com/browse/*
// @grant        GM_notification
// @updateURL    https://jira-pro-js.pages.dev/jira_tool.js
// @downloadURL  https://jira-pro-js.pages.dev/jira_tool.js
// ==/UserScript==

(function() {
    'use strict';

    const TARGET_ASSIGNEE = "E- Nguyen Quoc Doan (Mervyn) OS-V QS - XO";

    let currentAlertLevel = 0; 
    let notifiedLevel = 0;     
    let isBlinking = false;
    let blinkState = false;
    let blinkTimeout = null;
    let clockTimeout = null;

    let cachedDeadlineDate = null;
    let cachedTargetDate = null;
    let currentUrl = location.href;

    // ==========================================
    // 1. QUY TẮC MÀU SẮC & ICON TRẠNG THÁI
    // ==========================================
    function getStatusStyle(mins) {
        if (mins > 120) return { bg: '#22A06B', color: '#ffffff', icon: '⏳' };
        if (mins > 60) return { bg: '#FFC400', color: '#172B4D', icon: '🟡' }; 
        if (mins > 10) return { bg: '#FF991F', color: '#172B4D', icon: '🟠' }; 
        if (mins > 0) return { bg: '#DE350B', color: '#ffffff', icon: '⏰' }; 
        return { bg: '#5E6C84', color: '#ffffff', icon: '✖' };                 
    }

    // ==========================================
    // 2. GIAO DIỆN NHỎ GỌN (BỘ 3 NÚT)
    // ==========================================
    let shadowRoot = null;

    function initShadowPanel() {
        if (document.getElementById('mervyn-shadow-host')) return;

        const host = document.createElement('div');
        host.id = 'mervyn-shadow-host';
        host.style.cssText = 'position: fixed; right: 20px; bottom: 20px; z-index: 999999;';
        document.documentElement.appendChild(host);

        shadowRoot = host.attachShadow({ mode: 'open' });

        const panel = document.createElement('div');
        panel.style.cssText = `
            width: 125px;
            background: #ffffff;
            border: 1px solid #dfe1e6;
            border-radius: 6px;
            box-shadow: 0 4px 8px rgba(9, 30, 66, 0.15);
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            display: flex;
            flex-direction: column;
            overflow: hidden;
        `;
        
        const labelStyle = 'font-size: 9px; color: #5e6c84; font-weight: 700; text-transform: uppercase; margin-bottom: 3px; letter-spacing: 0.3px;';
        const boxStyle = 'font-size: 12px; font-weight: bold; padding: 4px; border-radius: 3px; text-align: center; background: #ebecf0; color: #172b4d; transition: all 0.3s; line-height: 1.2;';

        const infoZone = document.createElement('div');
        infoZone.style.cssText = 'padding: 8px; display: flex; flex-direction: column; gap: 8px;';

        const dlBox = document.createElement('div');
        dlBox.innerHTML = `<div style="${labelStyle}">Deadline</div>`;
        const timerUI = document.createElement('div');
        timerUI.id = 'mr-timer';
        timerUI.style.cssText = boxStyle;
        timerUI.innerText = 'Loading...';
        dlBox.appendChild(timerUI);
        infoZone.appendChild(dlBox);

        const gapBox = document.createElement('div');
        gapBox.innerHTML = `<div style="${labelStyle}">Target Gap</div>`;
        const gapUI = document.createElement('div');
        gapUI.id = 'mr-gap';
        gapUI.style.cssText = boxStyle;
        gapUI.innerText = '--';
        gapBox.appendChild(gapUI);
        infoZone.appendChild(gapBox);

        panel.appendChild(infoZone);

        const divider = document.createElement('div');
        divider.style.cssText = 'height: 1px; background: #dfe1e6; width: 100%;';
        panel.appendChild(divider);

        const actionZone = document.createElement('div');
        actionZone.style.cssText = 'padding: 8px; background: #fafbfc;';

        const driveRow = document.createElement('div');
        driveRow.style.cssText = 'display: flex; gap: 4px;'; 
        
        const btnU = createSmartBtn('U', '#0c66e4', "Click: Mở | Dbl-Click: Copy U", 
            () => openFolder("U:\\Delivery\\Image Desk Dropbox\\ImageDesk Delivery"),
            () => copyFolder("U:\\Delivery\\Image Desk Dropbox\\ImageDesk Delivery")
        );
        const btnZ = createSmartBtn('Z', '#22a06b', "Click: Mở | Dbl-Click: Copy Z", 
            () => openFolder("Z:\\01.Ursin Photo"),
            () => copyFolder("Z:\\01.Ursin Photo")
        );
        const btnS = createSmartBtn('S', '#172b4d', "Dbl-Click: Copy form QC2 Slack", 
            () => {}, 
            copySlackMessage
        );
        
        driveRow.appendChild(btnU); 
        driveRow.appendChild(btnZ);
        driveRow.appendChild(btnS);
        actionZone.appendChild(driveRow);

        panel.appendChild(actionZone);
        shadowRoot.appendChild(panel);
    }

    function createSmartBtn(text, bgColor, title, singleAction, dblAction) {
        const btn = document.createElement('button');
        btn.innerHTML = text;
        btn.title = title;
        btn.style.cssText = `
            flex: 1; height: 26px; background: ${bgColor}; color: white; border: none;
            border-radius: 3px; font-weight: 600; font-size: 11px; cursor: pointer; 
            transition: filter 0.2s; display: flex; align-items: center; justify-content: center;
        `;
        btn.onmouseover = () => btn.style.filter = 'brightness(1.15)';
        btn.onmouseout = () => btn.style.filter = 'brightness(1)';
        
        let clickTimer = null;
        
        btn.addEventListener('click', (e) => { 
            e.stopPropagation(); e.preventDefault(); 
            if (clickTimer) clearTimeout(clickTimer);
            clickTimer = setTimeout(() => { singleAction(); }, 250); 
        });

        btn.addEventListener('dblclick', (e) => {
            e.stopPropagation(); e.preventDefault();
            if (clickTimer) clearTimeout(clickTimer);
            dblAction();
        });
        
        return btn;
    }


    // ==========================================
    // 3. ĐỌC DỮ LIỆU HTML TĨNH LẶNG
    // ==========================================
    function getAssignmentData() {
        try {
            let year = null, month = null, day = null;
            const createdEl = document.querySelector('p[data-renderer-start-pos="1"]');
            if (createdEl && createdEl.innerText.includes('Created:')) {
                const match = createdEl.innerText.match(/Created:\s*([0-9-:\s]+)/);
                if (match) {
                    const parts = match[1].trim().split(' ')[0].split('-');
                    if (parts.length === 3) { year = parts[0]; month = parts[1]; day = parts[2]; }
                }
            }
            if (!year) {
                const orderBtn = document.querySelector('button[aria-label="Edit Order creation time"]');
                if (orderBtn && orderBtn.parentElement) {
                    const dateObj = new Date(orderBtn.parentElement.innerText.trim());
                    if (!isNaN(dateObj.getTime())) {
                        year = dateObj.getFullYear().toString();
                        month = String(dateObj.getMonth() + 1).padStart(2, '0');
                        day = String(dateObj.getDate()).padStart(2, '0');
                    }
                }
            }

            const titleEl = document.querySelector('h1[data-testid="issue.views.issue-base.foundation.summary.heading"]');
            let assignmentName = titleEl ? titleEl.innerText.trim().replace(/\s*-\s*XO editing\s*$/i, '').replace(/\s*-\s*Professional standard\s*$/i, '').replace(/[<>:"\/\\|?*]/g, '').trim() : null;

            const clientTagEl = document.querySelector('div[data-testid="issue.views.field.single-line-text.read-view.customfield_10602"]');
            const clientTag = clientTagEl ? clientTagEl.innerText.trim() : null;

            return { assignmentName, clientTag, year, month, day };
        } catch (error) { return {}; } 
    }

    function fetchTimeFromHTML(label) {
        try {
            let wrappers = document.querySelectorAll('[data-component-selector="jira-issue-field-heading-field-wrapper"]');
            let targetWrapper = null;
            for (let w of wrappers) {
                if (w.innerText && w.innerText.includes(label)) { targetWrapper = w; break; }
            }
            if (!targetWrapper && label === 'Deadline, Post-production') {
                targetWrapper = document.querySelector('[data-testid*="customfield_10701"]');
            }

            if (targetWrapper) {
                const btn = targetWrapper.querySelector('button');
                const timeEl = targetWrapper.querySelector('time');
                let timeStr = null;
                if (btn && btn.innerText) timeStr = btn.innerText.trim();
                else if (timeEl && timeEl.innerText) timeStr = timeEl.innerText.trim();
                else {
                    let textLines = targetWrapper.innerText.split('\n').map(l => l.trim()).filter(l => l !== '');
                    let dateLine = textLines.find(l => /\d{4}/.test(l) && !l.includes(label));
                    timeStr = dateLine ? dateLine : (textLines.length > 0 ? textLines[textLines.length - 1] : null);
                }
                if (timeStr) {
                    const d = new Date(timeStr);
                    return isNaN(d.getTime()) ? null : d;
                }
            }
        } catch (error) {}
        return null;
    }

    function isTaskClosed() {
        try {
            const statusBtn = document.getElementById('issue.fields.status-view.status-button');
            return statusBtn && statusBtn.innerText && statusBtn.innerText.toLowerCase().includes('closed');
        } catch(e) { return false; }
    }


    // ==========================================
    // 4. MỞ THƯ MỤC & COPY ĐƯỜNG DẪN / TIN NHẮN
    // ==========================================
    function buildPath(basePath) {
        const { assignmentName, clientTag, year, month, day } = getAssignmentData();
        if (!month) return null;
        
        let pathParts = [basePath];
        if (year) pathParts.push(year);
        pathParts.push(month);
        if (day) pathParts.push(day);
        if (clientTag) pathParts.push(clientTag);
        if (assignmentName) pathParts.push(assignmentName);
        return pathParts.join('\\');
    }

    function openFolder(basePath) {
        const path = buildPath(basePath);
        if (!path) { alert(`⚠️ Vui lòng chờ Jira load xong dữ liệu!`); return; }
        const a = document.createElement('a');
        a.href = "openfolder://" + encodeURIComponent(path);
        a.click();
    }

    function copyFolder(basePath) {
        const path = buildPath(basePath);
        if (path) {
            navigator.clipboard.writeText(path)
                .then(() => showToast("Copied path!"))
                .catch(e => console.error(e));
        }
    }

    // Trích xuất tên Assignee và Copy Rich Text
    function copySlackMessage() {
        const { clientTag } = getAssignmentData();
        const tagDisplay = clientTag ? clientTag : "N/A";
        
        let deadlineStr = "N/A";
        let remainingStrPlain = "";
        let remainingStrHtml = "";
        let statusIcon = "🟢"; 

        if (cachedDeadlineDate) {
            deadlineStr = cachedDeadlineDate.toLocaleString('en-US', { 
                month: 'short', day: 'numeric', year: 'numeric', 
                hour: 'numeric', minute: '2-digit' 
            });

            const nowOslo = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Oslo" }));
            const diffMins = Math.floor((cachedDeadlineDate - nowOslo) / (1000 * 60));
            
            let absMins = Math.abs(diffMins);
            let h = Math.floor(absMins / 60); let m = absMins % 60;
            let sign = diffMins < 0 ? "-" : "";
            
            let timeText = `(${sign}${h > 0 ? h + 'h ' : ''}${m}m remaining)`;
            
            remainingStrPlain = ` ${timeText}`;
            remainingStrHtml = ` <b>${timeText}</b>`; 

            if (diffMins > 90) statusIcon = "🟢";
            else if (diffMins > 30) statusIcon = "🟠";
            else if (diffMins >= 10) statusIcon = "🔴";
            else statusIcon = "🆘";
        }

        // Tự động tìm tên English (Nằm trong ngoặc đơn) của Assignee
        let assigneeName = "Team";
        try {
            const assigneeField = document.querySelector('[data-testid="issue.views.field.user.assignee"]');
            if (assigneeField && assigneeField.innerText) {
                const match = assigneeField.innerText.match(/\(([^)]+)\)/);
                if (match && match[1]) {
                    assigneeName = match[1].trim();
                }
            }
        } catch(e) {}

        // Đã bỏ ký tự @ trước tên assigneeName
        const plainText = `Hi ${assigneeName},\nCould you please help with this QC2?\n• ${location.href}, ${tagDisplay}\n• Deadline: ${deadlineStr}${remainingStrPlain} ${statusIcon}\nThank you!`;
        
        const htmlText = `Hi ${assigneeName},<br>Could you please help with this QC2?<br>• <a href="${location.href}">${location.href}</a>, ${tagDisplay}<br>• Deadline: ${deadlineStr}${remainingStrHtml} ${statusIcon}<br>Thank you!`;

        try {
            const clipboardItem = new ClipboardItem({
                'text/plain': new Blob([plainText], { type: 'text/plain' }),
                'text/html': new Blob([htmlText], { type: 'text/html' })
            });
            
            navigator.clipboard.write([clipboardItem])
                .then(() => showToast("Copied Slack form!"))
                .catch(err => {
                    navigator.clipboard.writeText(plainText);
                    showToast("Copied Slack (Plain Text)!");
                });
        } catch (e) {
            navigator.clipboard.writeText(plainText);
            showToast("Copied Slack form!");
        }
    }

    function showToast(message) {
        if (!shadowRoot) return;
        let toast = document.createElement('div');
        toast.innerText = message;
        toast.style.cssText = `
            position: absolute; bottom: -30px; left: 50%; transform: translateX(-50%);
            background: #172b4d; color: #fff; font-size: 10px; padding: 4px 8px;
            border-radius: 4px; opacity: 0; transition: all 0.3s; white-space: nowrap; pointer-events: none;
        `;
        shadowRoot.appendChild(toast);
        setTimeout(() => { toast.style.bottom = '10px'; toast.style.opacity = '1'; }, 10);
        setTimeout(() => { 
            toast.style.opacity = '0'; toast.style.bottom = '-30px'; 
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    // ==========================================
    // 5. CẬP NHẬT GIAO DIỆN & BÁO ĐỘNG
    // ==========================================
    function setEmojiFavicon(emoji) {
        const canvas = document.createElement('canvas'); canvas.height = 64; canvas.width = 64;
        const ctx = canvas.getContext('2d'); ctx.font = '55px sans-serif'; ctx.fillText(emoji, 0, 50);
        let link = document.querySelector("link[rel*='icon']");
        if (!link) { link = document.createElement('link'); link.rel = 'shortcut icon'; document.head.appendChild(link); }
        link.type = 'image/x-icon'; link.href = canvas.toDataURL();
    }
    
    function manageTitleBlinker(emoji, minsLeft) {
        if (!isBlinking) {
            isBlinking = true;
            const loopBlink = () => {
                if (!isBlinking) return;
                blinkState = !blinkState;
                if (blinkState) setEmojiFavicon(emoji);
                else { let l = document.querySelector("link[rel*='icon']"); if(l) l.href = '/favicon.ico'; }
                
                let cleanTitle = document.title.replace(/^(🟡|🟠|🔴|⏰|💥|\[\d+m\]|\s)+/g, '').trim();
                document.title = `[${minsLeft}m] ${cleanTitle}`;
                blinkTimeout = setTimeout(loopBlink, 1000);
            };
            loopBlink();
        }
    }

    function stopBlinking() {
        isBlinking = false;
        clearTimeout(blinkTimeout);
        let l = document.querySelector("link[rel*='icon']"); if(l) l.href = '/favicon.ico';
        document.title = document.title.replace(/^(🟡|🟠|🔴|⏰|💥|\[\d+m\]|\s)+/g, '').trim();
    }

    function sendWindowsNotification(minsLeft, emoji) {
        const { assignmentName, clientTag } = getAssignmentData();
        const tagText = clientTag ? `[${clientTag}] ` : "";
        GM_notification({ title: `${emoji} DEADLINE SẮP TỚI!`, text: `Task: ${tagText}${assignmentName}\nCòn lại: ${minsLeft} phút.`, timeout: 10000, silent: false });
    }

    function formatTimeText(mins) {
        let absMins = Math.abs(mins);
        let h = Math.floor(absMins / 60); let m = absMins % 60;
        return (mins < 0 ? "-" : "") + (h > 0 ? `${h}h ` : "") + `${m}m`;
    }

    function updateGapPanel() {
        if (!shadowRoot) return;
        const gapUI = shadowRoot.getElementById('mr-gap');
        if (!gapUI) return;

        if (!cachedDeadlineDate || !cachedTargetDate) {
            gapUI.innerText = '--'; gapUI.style.background = '#ebecf0'; gapUI.style.color = '#172b4d';
            return;
        }

        const gapMins = Math.floor((cachedDeadlineDate - cachedTargetDate) / (1000 * 60));
        const style = getStatusStyle(gapMins);

        gapUI.innerText = `⏱ ${formatTimeText(gapMins)}`;
        gapUI.style.background = style.bg;
        gapUI.style.color = style.color;
    }

    function processAlarmsAndPanel(diffMins) {
        if (!shadowRoot) return;
        const timerUI = shadowRoot.getElementById('mr-timer');
        
        if (diffMins === null) {
            if (timerUI) { timerUI.innerHTML = 'No Data'; timerUI.style.background = '#ebecf0'; timerUI.style.color = '#172b4d'; }
            stopBlinking(); currentAlertLevel = 0; notifiedLevel = 0;
            return;
        }

        if (isTaskClosed()) {
            if (timerUI) { timerUI.innerHTML = '✅ CLOSED'; timerUI.style.background = '#e3fcef'; timerUI.style.color = '#006644'; }
            stopBlinking(); currentAlertLevel = 0; notifiedLevel = 0;
            return;
        }

        const style = getStatusStyle(diffMins);
        
        if (timerUI) {
            timerUI.innerText = `${style.icon} ${formatTimeText(diffMins)}`;
            timerUI.style.background = style.bg;
            timerUI.style.color = style.color;
        }

        let newLevel = 0; 
        if (diffMins <= 10 && diffMins > 0) newLevel = 3;
        else if (diffMins <= 60 && diffMins > 10) newLevel = 1;

        if (newLevel > 0) {
            manageTitleBlinker(style.icon, diffMins);
            currentAlertLevel = newLevel;
            try {
                const assigneeField = document.querySelector('[data-testid="issue.views.field.user.assignee"]');
                const isMervyn = assigneeField && assigneeField.innerText.includes(TARGET_ASSIGNEE);
                if (isMervyn && notifiedLevel !== newLevel) {
                    sendWindowsNotification(diffMins, style.icon); notifiedLevel = newLevel;
                }
            } catch(e) {}
        } else {
            stopBlinking(); currentAlertLevel = 0; notifiedLevel = 0;
        }
    }

    // ==========================================
    // 6. MAIN ENGINE
    // ==========================================
    function tickClock() {
        if (location.href !== currentUrl) {
            currentUrl = location.href;
            cachedDeadlineDate = null;
            cachedTargetDate = null;
            stopBlinking(); currentAlertLevel = 0; notifiedLevel = 0;
            if (shadowRoot) {
                const timerUI = shadowRoot.getElementById('mr-timer');
                if(timerUI) { timerUI.innerText = 'Loading...'; timerUI.style.background = '#ebecf0'; timerUI.style.color = '#172b4d';}
            }
        }

        if (location.pathname.includes('/browse/')) {
            initShadowPanel(); 
            
            if (!cachedDeadlineDate || !cachedTargetDate) {
                cachedDeadlineDate = fetchTimeFromHTML('Deadline, Post-production');
                cachedTargetDate = fetchTimeFromHTML('Target time');
            }
            
            if (cachedDeadlineDate) {
                const nowOslo = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Oslo" }));
                const diffMins = Math.floor((cachedDeadlineDate - nowOslo) / (1000 * 60));
                processAlarmsAndPanel(diffMins);
                updateGapPanel();
            } else {
                processAlarmsAndPanel(null); 
            }
        } else {
            const h = document.getElementById('mervyn-shadow-host'); if (h) h.remove();
            shadowRoot = null;
        }

        clockTimeout = setTimeout(tickClock, 2000); 
    }

    tickClock();

})();
