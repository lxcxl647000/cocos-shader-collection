import { _decorator, Button, Component, EventHandler, Node } from 'cc';
import { PanelComponent, PanelHideOption, PanelShowOption } from '../../framework/lib/router/PanelComponent';
import { qc } from '../../framework/qc';
import { PanelConfigs } from '../../configs/PanelConfigs';
const { ccclass, property } = _decorator;

@ccclass('MainPanel')
export class MainPanel extends PanelComponent {
    @property(Node)
    btnParents: Node = null;
    @property(Node)
    btnParents2: Node = null;

    private _btnsInited: boolean = false;

    show(option: PanelShowOption): void {
        option.onShowed();

        if (!this._btnsInited) {
            this._initBtns(this.btnParents);
            this._initBtns(this.btnParents2);

            this._btnsInited = true;
        }
    }
    hide(option: PanelHideOption): void {
        option.onHided();
    }

    private _initBtns(parent: Node) {
        if (parent) {
            for (let i = 0; i < parent.children.length; i++) {
                const btnNode = parent.children[i];
                let btn = btnNode.getComponent(Button);
                if (btn) {
                    let handler = new EventHandler();
                    handler.target = this.node;
                    handler.component = 'MainPanel';
                    handler.handler = `on${btnNode.name}`;
                    btn.clickEvents.push(handler);
                }
            }
        }
    }

    onSpriteAblation() {
        qc.panelRouter.showPanel({ panel: PanelConfigs.SpriteAblation });
    }

    onButtonAmbilight() {
        qc.panelRouter.showPanel({ panel: PanelConfigs.ButtonAmbilight });
    }

    onCircleAvatar() {
        qc.panelRouter.showPanel({ panel: PanelConfigs.CircleAvatar });
    }

    onDissolve() {
        qc.panelRouter.showPanel({ panel: PanelConfigs.Dissolve });
    }

    onDrawCard() {
        qc.panelRouter.showPanel({ panel: PanelConfigs.DrawCard });
    }

    onTransition() {
        qc.panelRouter.showPanel({ panel: PanelConfigs.Transition });
    }

    onReelUnfoldingClosing() {
        qc.panelRouter.showPanel({ panel: PanelConfigs.ReelUnfoldingClosing });
    }

    onModelDissolve() {
        qc.panelRouter.showPanel({
            panel: PanelConfigs.ModelDissolve,
            onShowed: () => {
                this.node.active = false;
            },
            data: this.node
        });
    }
}