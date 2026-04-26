// SPDX-License-Identifier: GPL-2.0-or-later
// Ported to GNOME 45+ ESM by Antigravity

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

import {Indicator} from './primaryGpu.js';

export default class MutterPrimaryGpuExtension extends Extension {
    enable() {
        this._indicator = new Indicator();

        // Add the GPU submenu item into the Quick Settings panel
        Main.panel.statusArea.quickSettings.menu.addMenuItem(
            this._indicator.menuItem
        );
    }

    disable() {
        if (this._indicator) {
            this._indicator.destroy();
            this._indicator = null;
        }
    }
}
