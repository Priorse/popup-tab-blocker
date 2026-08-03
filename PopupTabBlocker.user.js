// ==UserScript==
// @name         Pop-up Tab Blocker
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Block pop-up tabs and modal overlays (does not block ads)
// @author       Priorse
// @match        *://*/*
// @grant        window.close
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    // Block window.open() attempts for new tabs/windows
    const originalOpen = window.open;
    window.open = function(url, target, features) {
        console.log('Pop-up tab blocked:', url);
        return null;
    };

    // Remove intrusive modal overlays (but not ads)
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(function() {
            // Only target modal/popup overlays, NOT ads
            const modalSelectors = [
                '[class*="modal"]',
                '[class*="dialog"]',
                '[class*="popup"]',
                '[id*="modal"]',
                '[id*="dialog"]',
                '[id*="popup"]'
            ];

            modalSelectors.forEach(selector => {
                try {
                    document.querySelectorAll(selector).forEach(el => {
                        // Skip navigation, headers, ads
                        if (!el.classList.contains('navbar') && 
                            !el.id.includes('header') &&
                            !el.classList.contains('ad') &&
                            !el.id.includes('ad')) {
                            el.remove();
                        }
                    });
                } catch(e) {}
            });

            // Unlock body scroll if modal locked it
            document.body.style.overflow = 'auto';
            document.documentElement.style.overflow = 'auto';
        }, 500);
    });

    console.log('Pop-up blocker active (ads allowed)');
})();
