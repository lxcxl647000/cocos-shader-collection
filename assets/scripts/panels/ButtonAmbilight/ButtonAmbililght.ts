import { _decorator, CCInteger, Component, Material, Node, Sprite } from 'cc';
import { PanelComponent, PanelHideOption, PanelShowOption } from '../../framework/lib/router/PanelComponent';
const { ccclass, property } = _decorator;

@ccclass('ButtonAmbililght')
export class ButtonAmbililght extends PanelComponent {
    @property(Sprite)
    sprite: Sprite = null;
    @property
    private _max: number = 1;
    @property(CCInteger)
    get max(): number {
        return this._max;
    }
    set max(value: number) {
        this._max = value;
    }

    private _material: Material = null;
    private _flashTime: number = 0;

    protected onLoad(): void {
        if (!this._material && this.sprite) {
            this._material = this.sprite.getSharedMaterial(0);
        }
    }

    show(option: PanelShowOption): void {
        option.onShowed();
        this._flashTime = 0;
    }
    hide(option: PanelHideOption): void {
        option.onHided();
    }

    protected update(dt: number): void {
        let flashTime = this._flashTime;
        if (flashTime > this.max) {
            flashTime = 0;
        }
        flashTime += dt;
        this._setFlashTime(flashTime);
        this._flashTime = flashTime;
    }

    private _setFlashTime(flashTime: number) {
        if (this._material && this.sprite.node.active) {
            this._material.setProperty('flashTime', flashTime);
        }
    }
}