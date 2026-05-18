import { _decorator, Component, Material, Node, Slider, Sprite } from 'cc';
import { PanelComponent, PanelHideOption, PanelShowOption } from '../../framework/lib/router/PanelComponent';
import { qc } from '../../framework/qc';
import { PanelConfigs } from '../../configs/PanelConfigs';
const { ccclass, property } = _decorator;

@ccclass('SpriteAblation')
export class SpriteAblation extends PanelComponent {
    @property(Sprite)
    sprite: Sprite = null;
    @property(Slider)
    slider: Slider = null;

    private _material: Material = null;
    onLoad() {
        this._material = this.sprite.node.getComponent(Sprite).customMaterial;
    }

    show(option: PanelShowOption): void {
        option.onShowed();
        this._setMatProp(0);
        this.slider.progress = 0;
    }
    hide(option: PanelHideOption): void {
        option.onHided();
    }

    private _setMatProp(value) {
        if (this._material) {
            this._material.setProperty('noiseThreshold', value);
        }
    }

    onSlider(slider: Slider) {
        const value = slider.progress * 1.0;
        this._setMatProp(value);
    }

    onClose() {
        qc.panelRouter.hide({ panel: PanelConfigs.SpriteAblation });
    }
}