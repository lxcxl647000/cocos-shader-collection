import { _decorator, Component, Node } from 'cc';
import { PanelConfig } from '../framework/lib/router/PanelConfig';
import { qc } from '../framework/qc';
const { ccclass, property } = _decorator;

@ccclass('ButtonClose')
export class ButtonClose extends Component {
    private _panel: PanelConfig = null;

    public init(panel: PanelConfig) {
        this._panel = panel;
    }

    onClose() {
        if (this._panel) {
            if (!this._panel.destroy) {
                qc.panelRouter.hide({ panel: this._panel });
            }
            else {
                qc.panelRouter.destroy({ panel: this._panel });
            }
        }
    }
}