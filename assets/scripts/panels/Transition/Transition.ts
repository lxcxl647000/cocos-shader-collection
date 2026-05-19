import { _decorator, Button, Component, EventHandler, EventTouch, instantiate, Label, Material, Node, Sprite } from 'cc';
import { PanelComponent, PanelHideOption, PanelShowOption } from '../../framework/lib/router/PanelComponent';
const { ccclass, property } = _decorator;

interface MatInfo {
    mat: Material;
    beginTime: number;
    endTime: number;
    speedTime: number;
}
@ccclass('Transition')
export class Transition extends PanelComponent {
    @property(Material)
    mats: Material[] = [];
    @property(Label)
    transitionLabel: Label = null;
    @property(Node)
    btnTmp: Node = null;
    @property(Node)
    btnParent: Node = null;
    @property(Sprite)
    front: Sprite = null;

    private _matInfo: MatInfo = null;
    private _matInfos: MatInfo[] = [];
    private _time: number = 0;
    private _canClick: boolean = true;

    show(option: PanelShowOption): void {
        option.onShowed();

        this._initMats();
        this._initBtns();
    }
    hide(option: PanelHideOption): void {
        option.onHided();
    }

    private _initMats() {
        for (let i = 0; i < this.mats.length; i++) {
            let mat = this.mats[i];
            let matInfo: MatInfo = { mat: mat, beginTime: 0, endTime: 0, speedTime: 0 };
            this._setMatInfo(i, matInfo);
            this._matInfos.push(matInfo);
        }
    }

    private _setMatInfo(index: number, matInfo: MatInfo) {
        switch (index) {
            case 0:
            case 1:
            case 2:
                matInfo.beginTime = 0;
                matInfo.endTime = 0.5;
                matInfo.speedTime = 0.005;
                break;
            case 3:
            case 4:
                matInfo.beginTime = 0;
                matInfo.endTime = 1.2;
                matInfo.speedTime = 0.012;
                break;
            case 5:
                matInfo.beginTime = 0;
                matInfo.endTime = 0.8;
                matInfo.speedTime = 0.008;
                break;
            case 6:
            case 9:
            case 12:
                matInfo.beginTime = 0;
                matInfo.endTime = 1;
                matInfo.speedTime = 0.01;
                break;
            case 7:
                matInfo.beginTime = 0;
                matInfo.endTime = 3.2;
                matInfo.speedTime = 0.032;
                break;
            case 8:
            case 10:
                matInfo.beginTime = -1;
                matInfo.endTime = 1;
                matInfo.speedTime = 0.02;
                break;
            case 11:
            case 13:
                matInfo.beginTime = 0;
                matInfo.endTime = 6.5;
                matInfo.speedTime = 0.065;
                break;
            case 14:
                matInfo.beginTime = -0.5;
                matInfo.endTime = 0.5;
                matInfo.speedTime = 0.01;
                break;
        }
    }

    private _initBtns() {
        if (this.btnTmp && this.mats.length > 0 && this.btnParent) {
            for (let i = 0; i < this.mats.length; i++) {
                let name = this.mats[i].name;
                let node = instantiate(this.btnTmp);
                node.active = true;
                node.name = this.mats[i].name;
                node.parent = this.btnParent;
                let label = node.getComponentInChildren(Label);
                if (label) {
                    label.string = name;
                }
                let btn = node.getComponent(Button);
                if (btn) {
                    let handler = new EventHandler();
                    handler.target = this.node;
                    handler.component = 'Transition';
                    handler.handler = 'onMatBtn';
                    handler.customEventData = i.toString();
                    btn.clickEvents.push(handler);
                }
            }
        }
    }

    onMatBtn(e: EventTouch, param: string) {
        if (!this._canClick) {
            return;
        }
        this._canClick = false;
        this.front.customMaterial = null;
        this._matInfo = null;
        this._setTransitionLabel('');

        setTimeout(() => {
            let index = +param;
            if (index < this._matInfos.length) {
                let matInfo = this._matInfos[index];
                this._time = matInfo.beginTime;
                this.front.customMaterial = matInfo.mat;
                matInfo.mat.setProperty('blendValue', matInfo.beginTime);
                this._setTransitionLabel(matInfo.mat.name);
                this._matInfo = matInfo;
            }
            this._canClick = true;
        }, 500);
    }

    private _setTransitionLabel(str: string) {
        if (this.transitionLabel) {
            this.transitionLabel.string = str;
        }
    }

    protected update(dt: number): void {
        if (!this._matInfo) {
            return;
        }
        this._time += this._matInfo.speedTime;

        this._matInfo.mat.setProperty('blendValue', this._time);

        if (this._time >= this._matInfo.endTime) {
            this._matInfo = null;
            this._setTransitionLabel('');
        }
    }
}