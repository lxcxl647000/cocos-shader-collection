import { _decorator, Component, Label, Material, Node, Sprite } from 'cc';
import { PanelComponent, PanelHideOption, PanelShowOption } from '../../framework/lib/router/PanelComponent';
const { ccclass, property } = _decorator;

@ccclass('ReelUnfoldingClosing')
export class ReelUnfoldingClosing extends PanelComponent {
    @property(Sprite)
    sprite: Sprite = null;
    @property(Label)
    btnLabel: Label = null;

    private _direction = 1;
    private _isAni = false;
    private _progress = 1;
    private _mat: Material = null;
    private _speed: number = .2;

    show(option: PanelShowOption): void {
        option.onShowed();
    }
    hide(option: PanelHideOption): void {
        option.onHided();
    }

    protected start(): void {
        if (!this._mat && this.sprite) {
            this._mat = this.sprite.material;
        }
    }

    protected update(dt: number): void {
        if (!this._isAni) {
            return;
        }
        this._progress += dt * this._direction * this._speed;
        if (this._mat) {
            this._mat.setProperty('progress', this._progress);
        }
        if (this._progress >= 1 || this._progress <= 0) {
            this._isAni = false;
        }
    }

    onSwitch() {
        this._direction = -this._direction;
        this._setBtnLabel();
        this._isAni = true;
    }

    private _setBtnLabel() {
        if (this.btnLabel) {
            this.btnLabel.string = this._direction > 0 ? '收拢' : '展开';
        }
    }

    onAddSpeed() {
        this._speed += .1;
    }

    onMinusSpeed() {
        if (this._speed - .1 > 0) {
            this._speed -= .1;
        }
    }
}