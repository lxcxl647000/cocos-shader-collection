import { _decorator, Component, instantiate, Node, Prefab, v3 } from 'cc';
import { PanelComponent, PanelHideOption, PanelShowOption } from '../../framework/lib/router/PanelComponent';
import CocosUtils from '../../utils/CocosUtils';
import { BundleConfigs } from '../../configs/BundleConfigs';
import { qc } from '../../framework/qc';
import EventDef from '../../constants/EventDef';
import { ModelDissolveType, FoxModelDissovle } from '../../main/FoxModelDissovle';
const { ccclass, property } = _decorator;

@ccclass('ModelDissolve')
export class ModelDissolve extends PanelComponent {
    private mainPanelNode: Node = null;
    private _fox: FoxModelDissovle = null;

    show(option: PanelShowOption): void {
        option.onShowed();
        this.mainPanelNode = option.data;
        this._createFox();
    }
    hide(option: PanelHideOption): void {
        option.onHided();
        if (this._fox) {
            this._fox.node.destroy();
            this._fox = null;
        }
        if (this.mainPanelNode) {
            this.mainPanelNode.active = true;
        }
    }

    private _createFox() {
        CocosUtils.loadFromBundle<Prefab>(BundleConfigs.ModelDissolve, 'prefabs/Fox', Prefab).then((prefab: Prefab) => {
            if (prefab) {
                let node = instantiate(prefab);
                qc.eventManager.emit(EventDef.Add3DObject, { node, pos: v3(0, -4, 0), scale: v3(0.5, 0.5, 0.5) });
                this._fox = node.getComponent(FoxModelDissovle);
            }
        });
    }

    onBtnDissolve() {
        if (!this._fox) {
            return;
        }
        this._fox.doDissolve(ModelDissolveType.Dissolve);
    }

    onBtnDissolveUp() {
        if (!this._fox) {
            return;
        }
        this._fox.doDissolve(ModelDissolveType.DissolveUp);
    }

    onBtnDissolveExpand() {
        if (!this._fox) {
            return;
        }
        this._fox.doDissolve(ModelDissolveType.DissolveExpand);
    }
}