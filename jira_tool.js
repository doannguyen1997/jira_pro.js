// ==UserScript==
// @name         Jira Folder Opener & Deadline Pro (Final)
// @namespace    http://tampermonkey.net/
// @version      6.25
// @description  Bản 6.25: Loại bỏ vòng lặp tiêm DOM. Dùng MutationObserver + Debounce an toàn tuyệt đối với React.
// @match        *://kolbiss.jira.com/browse/*
// @grant        GM_notification
// @updateURL    https://jira-pro-js.pages.dev/jira_tool.js
// @downloadURL  https://jira-pro-js.pages.dev/jira_tool.js
// ==/UserScript==

(function() {
    'use strict';

    const TARGET_ASSIGNEE = "E- Nguyen Quoc Doan (Mervyn) OS-V QS - XO";

    let blinkInterval = null;
    let isAltState = false;
    let currentAlertLevel = 0; 
    let notifiedLevel = 0;     
    let currentEmoji = '';
    let currentMinsLeft = 0;

    let cachedDeadlineDate = null;
    let currentUrl = location.href;

    // ==========================================
    // 1. CÁC HÀM XỬ LÝ LẤY DỮ LIỆU
    // ==========================================
    
    function getJiraDate() {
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
        return { year, month, day };
    }

    function getAssignmentData() {
        const titleEl = document.querySelector('h1[data-testid="issue.views.issue-base.foundation.summary.heading"]');
        let assignmentName = titleEl ? titleEl.innerText.trim().replace(/\s*-\s*XO editing\s*$/i, '').replace(/\s*-\s*Professional standard\s*$/i, '').replace(/[<>:"\/\\|?*]/g, '').trim() : null;
        const clientTagEl = document.querySelector('div[data-testid="issue.views.field.single-line-text.read-view.customfield_10602"]');
        const clientTag = clientTagEl ? clientTagEl.innerText.trim() : null;
        const { year, month, day } = getJiraDate();
        return { assignmentName, clientTag, year, month, day };
    }

    function fetchDeadlineFromDOM() {
        let dlString = null;
        let dlWrapper = document.querySelector('[data-testid*="customfield_10701"]');
        if (!dlWrapper) {
            const wrappers = document.querySelectorAll('[data-component-selector="jira-issue-field-heading-field-wrapper"]');
            for (let w of wrappers) {
                if (w.innerText && w.innerText.includes('Deadline, Post-production')) {
                    dlWrapper = w;
                    break;
                }
            }
        }
        
        if (dlWrapper) {
            const btn = dlWrapper.querySelector('button');
            const timeEl = dlWrapper.querySelector('time');
            if (btn && btn.innerText) dlString = btn.innerText.trim();
            else if (timeEl && timeEl.innerText) dlString = timeEl.innerText.trim();
            else {
                let textLines = dlWrapper.innerText.split('\n').map(l => l.trim()).filter(l => l !== '');
                let dateLine = textLines.find(l => /\d{4}/.test(l) && l !== 'Deadline, Post-production');
                dlString = dateLine ? dateLine : (textLines.length > 0 ? textLines[textLines.length - 1] : null);
            }
        }

        if (!dlString) return null; 
        const deadlineDate = new Date(dlString);
        return isNaN(deadlineDate.getTime()) ? null : deadlineDate;
    }

    function fetchTargetTimeFromDOM() {
        let targetString = null;
        const wrappers = document.querySelectorAll('[data-component-selector="jira-issue-field-heading-field-wrapper"]');
        for (let w of wrappers) {
            if (w.innerText && w.innerText.includes('Target time')) {
                const btn = w.querySelector('button');
                const timeEl = w.querySelector('time');
                if (btn && btn.innerText) targetString = btn.innerText.trim();
                else if (timeEl && timeEl.innerText) targetString = timeEl.innerText.trim();
                else {
                    let textLines = w.innerText.split('\n').map(l => l.trim()).filter(l => l !== '');
                    let dateLine = textLines.find(l => /\d{4}/.test(l) && l !== 'Target time');
                    targetString = dateLine ? dateLine : (textLines.length > 0 ? textLines[textLines.length - 1] : null);
                }
                break;
            }
        }

        if (!targetString) return null;
        const targetDate = new Date(targetString);
        return isNaN(targetDate.getTime()) ? null : targetDate;
    }

    function getRealMinutesLeft() {
        if (!cachedDeadlineDate) cachedDeadlineDate = fetchDeadlineFromDOM();
        if (!cachedDeadlineDate) return null;

        const nowOsloString = new Date().toLocaleString("en-US", { timeZone: "Europe/Oslo" });
        const virtualOsloNow = new Date(nowOsloString);
        return Math.floor((cachedDeadlineDate - virtualOsloNow) / (1000 * 60));
    }

    function isTaskClosed() {
        const statusBtn = document.getElementById('issue.fields.status-view.status-button');
        if (statusBtn && statusBtn.innerText) {
            return statusBtn.innerText.toLowerCase().includes('closed');
        }
        return false;
    }

    // ==========================================
    // 2. TÍNH NĂNG ĐIỀN TỰ ĐỘNG (AUTO-FILL)
    // ==========================================

    function fillLocalStorage() {
        const { assignmentName, clientTag, year, month, day } = getAssignmentData();
        
        if (!month) {
            alert("⚠️ Lỗi: Không thể tạo đường dẫn vì không tìm thấy thông tin THÁNG!");
            return;
        }
        
        let pathParts = ["U:\\Delivery\\Image Desk Dropbox\\ImageDesk Delivery"];
        if (year) pathParts.push(year);
        pathParts.push(month);
        if (day) pathParts.push(day);
        if (clientTag) pathParts.push(clientTag);
        if (assignmentName) pathParts.push(assignmentName);
        
        const path = pathParts.join('\\');

        const editBtn = document.querySelector('button[aria-label="Edit Local Storage"]');
        if (!editBtn) {
            const fieldWrapper = document.querySelector('[data-testid*="customfield_13400"]');
            if (fieldWrapper) {
                const clickableArea = fieldWrapper.querySelector('[role="presentation"]');
                if (clickableArea) clickableArea.click();
            } else return;
        } else {
            editBtn.click();
        }

        setTimeout(() => {
            const editContainer = document.querySelector('[data-testid*="customfield_13400"]');
            if (!editContainer) return;

            const inputField = editContainer.querySelector('input');
            if (inputField) {
                const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
                nativeInputValueSetter.call(inputField, path);
                
                inputField.dispatchEvent(new Event('input', { bubbles: true }));
                inputField.focus();

                setTimeout(() => {
                    const saveBtn = editContainer.querySelector('button[aria-label="Save"], button[data-testid*="save"]');
                    if (saveBtn) saveBtn.click();
                }, 150);
            }
        }, 300);
    }

    // ==========================================
    // 3. TẠO CẤU TRÚC GIAO DIỆN (CHỈ TẠO 1 LẦN KHI DOM YÊN TĨNH)
    // ==========================================

    function openFolder(basePath) {
        const { assignmentName, clientTag, year, month, day } = getAssignmentData();
        if (!month) { alert(`⚠️ Lỗi: Không thể mở thư mục vì thiếu thông tin THÁNG!`); return; }
        
        let pathParts = [basePath];
        if (year) pathParts.push(year);
        pathParts.push(month);
        if (day) pathParts.push(day);
        if (clientTag) pathParts.push(clientTag);
        if (assignmentName) pathParts.push(assignmentName);
        
        const fullPath = pathParts.join('\\');
        const a = document.createElement('a');
        a.href = "openfolder://" + encodeURIComponent(fullPath);
        a.click();
    }

    function createToolButton(id, iconHtml, title, onClickHandler) {
        const btn = document.createElement('button');
        btn.id = id;
        btn.innerHTML = iconHtml; 
        btn.title = title;
        btn.style.cssText = `
            background: transparent; border: none; border-radius: 3px;
            padding: 0 4px; margin-right: 4px; cursor: pointer; display: inline-flex;
            align-items: center; justify-content: center; height: 32px;
            transition: background 0.1s ease-out;
        `;
        btn.onmouseover = () => btn.style.background = 'rgba(9, 30, 66, 0.08)';
        btn.onmouseout = () => btn.style.background = 'transparent';
        btn.onclick = onClickHandler;
        return btn;
    }

    function injectUIElements() {
        if (!location.pathname.includes('/browse/')) return;

        // 3.1. Chèn nút U & Z
        if (!document.getElementById('mervyn-btn-group')) {
            let targetBtn = document.querySelector('[data-testid="issue-field.security-level.ui.security-level-view.menu-item.button"]');
            if (!targetBtn) targetBtn = document.querySelector('button[aria-label="Share"], [data-testid="issue.views.issue-base.foundation.share.share-button.button"]');
            
            if (targetBtn && targetBtn.parentElement) {
                let parent = targetBtn.parentElement;
                parent.style.display = 'flex';
                parent.style.alignItems = 'center';

                const btnGroup = document.createElement('div');
                btnGroup.id = 'mervyn-btn-group';
                btnGroup.style.cssText = `display: inline-flex; align-items: center; order: -100; margin-right: 8px; flex-shrink: 0;`;

                const iconU = '<span style="background-color: #0c66e4; color: white; font-size: 13px; font-family: sans-serif; font-weight: bold; padding: 2px 7px; border-radius: 3px;">U</span>';
                const iconZ = '<span style="background-color: #22a06b; color: white; font-size: 13px; font-family: sans-serif; font-weight: bold; padding: 2px 7px; border-radius: 3px;">Z</span>';

                btnGroup.appendChild(createToolButton('btn-open-delivery-folder', iconU, 'Open Delivery (U:)', () => openFolder("U:\\Delivery\\Image Desk Dropbox\\ImageDesk Delivery")));
                btnGroup.appendChild(createToolButton('btn-open-ursin-folder', iconZ, 'Open Ursin Photo (Z:)', () => openFolder("Z:\\01.Ursin Photo")));
                
                parent.appendChild(btnGroup);
            }
        }

        // 3.2. Chèn khung Top Timer
        if (!document.getElementById('mervyn-top-timer')) {
            let rovoContainer = document.querySelector('[data-testid="atlassian-navigation.ui.conversation-assistant.app-navigation-ai-mate"]');
            if (!rovoContainer) {
                let bellBtn = document.querySelector('[data-testid="atlassian-navigation--notifications-button"]');
                if (bellBtn) rovoContainer = bellBtn.parentElement;
            }
            if (rovoContainer && rovoContainer.parentElement) {
                let parent = rovoContainer.parentElement;
                parent.style.display = 'flex';
                parent.style.alignItems = 'center';

                const timerContainer = document.createElement('div');
                timerContainer.id = 'mervyn-top-timer';
                timerContainer.style.cssText = `display: inline-flex; align-items: center; justify-content: center; margin-right: 12px; height: 32px; order: -100;`;
                parent.appendChild(timerContainer);
            }
        }

        // 3.3. Chèn khung Gap Time
        if (!document.getElementById('mervyn-time-gap')) {
            const wrappers = document.querySelectorAll('[data-component-selector="jira-issue-field-heading-field-wrapper"]');
            let targetTimeWrapper = null;
            for (let w of wrappers) {
                if (w.innerText && w.innerText.includes('Target time')) {
                    targetTimeWrapper = w; break;
                }
            }
            if (targetTimeWrapper) {
                const gapDiv = document.createElement('div');
                gapDiv.id = 'mervyn-time-gap';
                gapDiv.style.display = 'none'; // Sẽ hiển thị khi vòng lặp Data cập nhật số liệu
                targetTimeWrapper.appendChild(gapDiv);
            }
        }

        // 3.4. Chèn nút Paste Icon
        if (!document.getElementById('mervyn-paste-icon')) {
            const headings = document.querySelectorAll('[data-component-selector="jira-issue-field-heading-field-wrapper"]');
            let lsWrapper = null;
            for (let w of headings) {
                if (w.innerText && w.innerText.includes('Local Storage')) {
                    lsWrapper = w; break;
                }
            }
            if (lsWrapper) {
                const icon = document.createElement('span');
                icon.id = 'mervyn-paste-icon';
                icon.innerHTML = '📋';
                icon.style.cssText = `cursor: pointer; margin-left: 8px; font-size: 15px; vertical-align: middle; transition: transform 0.1s ease-in-out;`;
                icon.title = 'Double-click để Auto-fill đường dẫn U Drive';
                icon.onmouseover = () => icon.style.transform = 'scale(1.2)';
                icon.onmouseout = () => icon.style.transform = 'scale(1)';
                icon.ondblclick = () => fillLocalStorage();
                lsWrapper.appendChild(icon);
            }
        }
    }

    // ==========================================
    // 4. QUẢN LÝ DỮ LIỆU & BÁO THỨC (CẬP NHẬT NHẸ NHÀNG)
    // ==========================================

    function setEmojiFavicon(emoji) {
        const canvas = document.createElement('canvas');
        canvas.height = 64; canvas.width = 64;
        const ctx = canvas.getContext('2d');
        ctx.font = '55px sans-serif';
        ctx.fillText(emoji, 0, 50);
        let link = document.querySelector("link[rel*='icon']");
        if (!link) {
            link = document.createElement('link'); link.rel = 'shortcut icon'; document.head.appendChild(link);
        }
        link.type = 'image/x-icon'; link.href = canvas.toDataURL();
    }

    function restoreOriginalFavicon() {
        let link = document.querySelector("link[rel*='icon']");
        if (link) link.href = '/favicon.ico';
    }

    function updateBlinker(emoji, minsLeft) {
        currentEmoji = emoji;
        currentMinsLeft = minsLeft;
        if (!blinkInterval) {
            blinkInterval = setInterval(() => {
                isAltState = !isAltState;
                let cleanTitle = document.title.replace(/^(🟡|🟠|🔴|💥|\[\d+m\]|\s)+/g, '').trim();
                if (isAltState) setEmojiFavicon(currentEmoji); 
                else restoreOriginalFavicon();      
                document.title = `[${currentMinsLeft}m] ${cleanTitle}`;
            }, 1000); 
        }
    }

    function stopBlinking() {
        if (blinkInterval) {
            clearInterval(blinkInterval); blinkInterval = null; restoreOriginalFavicon();
        }
        document.title = document.title.replace(/^(🟡|🟠|🔴|💥|\[\d+m\]|\s)+/g, '').trim();
    }

    function sendWindowsNotification(minsLeft, emoji) {
        const { assignmentName, clientTag } = getAssignmentData();
        const tagText = clientTag ? `[${clientTag}] ` : "";
        GM_notification({
            title: `${emoji} JIRA WARNING: DEADLINE SẮP TỚI!`,
            text: `Task: ${tagText}${assignmentName}\nThời gian còn lại: ${minsLeft} phút.`,
            timeout: 10000, silent: false   
        });
    }

    function processAlarms(diffMins) {
        if (diffMins === null || diffMins < 0 || diffMins > 60 || isTaskClosed()) {
            if (currentAlertLevel !== 0) {
                stopBlinking(); currentAlertLevel = 0; notifiedLevel = 0;
            }
            return; 
        }
        const assigneeField = document.querySelector('[data-testid="issue.views.field.user.assignee"]');
        const isMervyn = assigneeField && assigneeField.innerText.includes(TARGET_ASSIGNEE);
        
        let newLevel = 0; let newEmoji = ''; 
        if (diffMins <= 10) { newLevel = 3; newEmoji = '🔴'; }
        else if (diffMins <= 30) { newLevel = 2; newEmoji = '🟠'; }
        else if (diffMins <= 60) { newLevel = 1; newEmoji = '🟡'; }

        if (currentAlertLevel !== newLevel) {
            updateBlinker(newEmoji, diffMins); currentAlertLevel = newLevel;
        } else { currentMinsLeft = diffMins; }

        if (isMervyn) {
            if (notifiedLevel !== newLevel) {
                sendWindowsNotification(diffMins, newEmoji); notifiedLevel = newLevel;
            }
        } else { notifiedLevel = newLevel; }
    }

    // Cập nhật text bên trong các khung (cực kỳ an toàn, không thay đổi DOM Node)
    function updateDataUI() {
        let diffMins = getRealMinutesLeft();
        processAlarms(diffMins);

        // Update Top Timer
        let timerEl = document.getElementById('mervyn-top-timer');
        if (timerEl) {
            if (diffMins === null) { 
                timerEl.innerHTML = ''; 
            } else {
                let absMins = Math.abs(diffMins);
                let h = Math.floor(absMins / 60); let m = absMins % 60;
                let timeText = (h > 0 ? `${h}h ` : "") + `${m}m`;
                let baseCSS = "display: inline-flex; align-items: center; font-size: 14px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-weight: 600; padding: 0 10px; border-radius: 3px; height: 26px; letter-spacing: 0.3px;";

                if (diffMins > 120) {
                    timerEl.innerHTML = `<span style="${baseCSS} background: #22A06B; color: #FFFFFF;">⏳ ${timeText}</span>`;
                } else if (diffMins > 60 && diffMins <= 120) {
                    timerEl.innerHTML = `<span style="${baseCSS} background: #FF991F; color: #172B4D;">⏱ ${timeText}</span>`;
                } else if (diffMins > 0 && diffMins <= 60) {
                    timerEl.innerHTML = `<span style="${baseCSS} background: #DE350B; color: #FFFFFF;">🔥 ${timeText}</span>`;
                } else if (diffMins === 0) {
                    timerEl.innerHTML = `<span style="${baseCSS} background: #DE350B; color: #FFFFFF;">🔥 DUE NOW</span>`;
                } else {
                    timerEl.innerHTML = `<span style="${baseCSS} background: #5E6C84; color: #FFFFFF;">✖ OVER: ${timeText}</span>`;
                }
            }
        }

        // Update Gap
        let gapDiv = document.getElementById('mervyn-time-gap');
        if (gapDiv) {
            const targetTime = fetchTargetTimeFromDOM();
            const deadline = fetchDeadlineFromDOM();
            if (!targetTime || !deadline) {
                gapDiv.style.display = 'none';
            } else {
                gapDiv.style.display = 'inline-block';
                const gapMins = Math.floor((deadline - targetTime) / (1000 * 60));
                let absGap = Math.abs(gapMins);
                let gh = Math.floor(absGap / 60); let gm = absGap % 60;
                let gapText = (gapMins < 0 ? "-" : "") + (gh > 0 ? `${gh}h ` : "") + `${gm}m`;

                let bgColor = ""; let textColor = "#FFFFFF"; 
                if (gapMins > 120) { bgColor = "#22A06B"; } 
                else if (gapMins > 60 && gapMins <= 120) { bgColor = "#FFC400"; textColor = "#172B4D"; } 
                else if (gapMins > 30 && gapMins <= 60) { bgColor = "#FF8B00"; } 
                else { bgColor = "#DE350B"; }

                gapDiv.style.cssText = `margin: 6px 0 0 0; padding: 3px 8px; border-radius: 3px; background-color: ${bgColor}; color: ${textColor}; font-size: 12px; font-weight: bold; display: inline-block; box-shadow: 0 1px 2px rgba(0,0,0,0.1);`;
                gapDiv.innerHTML = `⏱ Gap: ${gapText}`;
            }
        }
    }


    // ==========================================
    // 5. THE NEW HEART: MUTATION OBSERVER (THAY THẾ HOÀN TOÀN SETINTERVAL DOM)
    // ==========================================

    let debounceTimer;

    // Cứ mỗi khi Jira tải xong 1 cái gì đó, nó sẽ báo cho con mắt (observer) này biết
    const observer = new MutationObserver(() => {
        // Hủy việc chèn nút nếu DOM vẫn đang biến động liên tục
        clearTimeout(debounceTimer);
        
        // Chỉ khi Jira ngưng vẽ trong 0.3 giây (300ms) -> Nó mới nhẹ nhàng đưa nút vào
        debounceTimer = setTimeout(() => {
            if (location.pathname.includes('/browse/')) {
                injectUIElements();
            }
        }, 300); 
    });

    // Mở mắt quan sát toàn bộ trang Jira
    observer.observe(document.body, { childList: true, subtree: true });

    // Vòng lặp duy nhất còn tồn tại: Cập nhật đồng hồ đếm ngược mỗi giây. Vòng lặp này không tạo/xóa DOM nên tuyệt đối an toàn.
    setInterval(() => {
        if (location.href !== currentUrl) {
            currentUrl = location.href;
            cachedDeadlineDate = null;
            stopBlinking();
            currentAlertLevel = 0;
            notifiedLevel = 0;
        }
        if (location.pathname.includes('/browse/')) {
            updateDataUI();
        }
    }, 1000);

})();
