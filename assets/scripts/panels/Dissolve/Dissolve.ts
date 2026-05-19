import { _decorator, Component, Label, Material, Node, sp, Sprite } from 'cc';
import { PanelComponent, PanelHideOption, PanelShowOption } from '../../framework/lib/router/PanelComponent';
const { ccclass, property } = _decorator;

@ccclass('Dissolve')
export class Dissolve extends PanelComponent {
    @property(Label)
    label: Label = null;
    @property(Sprite)
    ghostSprite: Sprite = null;
    @property(Sprite)
    manSprite: Sprite = null;
    @property(sp.Skeleton)
    sp: sp.Skeleton = null;

    private _flag = false;
    private _ghostMat: Material = null;
    private _manMat: Material = null;
    private _spMat: { [key: string]: Material } = null;
    private _fade: number = 0;
    private _direction: number = 1;
    private _speed: number = 0.8;

    show(option: PanelShowOption): void {
        option.onShowed();
    }
    hide(option: PanelHideOption): void {
        option.onHided();
    }

    protected start(): void {
        if (!this._ghostMat && this.ghostSprite) {
            this._ghostMat = this.ghostSprite.material;
        }
        if (!this._manMat && this.manSprite) {
            this._manMat = this.manSprite.material;
        }
        if (!this._spMat && this.sp) {
            this._spMat = this.sp["_materialCache"];
        }
    }

    protected update(dt: number): void {
        if (!this._flag) {
            return;
        }
        this._dissolve(this._ghostMat, this._fade);
        this._dissolve(this._manMat, this._fade);
        for (let key in this._spMat) {
            this._dissolve(this._spMat[key], this._fade);
        }

        if (this._fade >= 0 && this._fade <= 1) {
            this._fade += this._direction * this._speed * dt;
        }
        else {
            this._flag = false;
            this._fade = this._fade > 1 ? 1 : 0;
            this._direction = -this._direction;
        }
        if (this.label) {
            this.label.string = `溶解程度 ${this._fade.toFixed(1)}`;
        }
    }

    onSwitch() {
        if (this._flag) {
            return;
        }
        this._flag = true;
    }

    private _dissolve(mat: Material, value: number) {
        if (mat) {
            mat.setProperty('fade_pct', value);
        }
    }
}