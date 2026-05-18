import { _decorator, Component, Label, Material, Node, Slider, Sprite, v2, Vec2 } from 'cc';
import { PanelComponent, PanelHideOption, PanelShowOption } from '../../framework/lib/router/PanelComponent';
const { ccclass, property } = _decorator;

@ccclass('CircleAvatar')
export class CircleAvatar extends PanelComponent {
    @property(Sprite)
    sprite: Sprite = null;
    @property(Slider)
    whRadioSlider: Slider = null;
    @property(Slider)
    radiusSlider: Slider = null;
    @property(Slider)
    centerXSlider: Slider = null;
    @property(Slider)
    centerYSlider: Slider = null;
    @property(Slider)
    blurSlider: Slider = null;

    private _material: Material = null;
    private _whRadio: number = 0;
    private _radius: number = 0;
    private _blur: number = 0;
    private _center: Vec2 = Vec2.ZERO;

    protected onLoad(): void {
        if (!this._material && this.sprite) {
            this._material = this.sprite.getSharedMaterial(0);
            if (this._material) {
                this._whRadio = this._getMatProperty('wh_ratio');
                this._radius = this._getMatProperty('radius');
                this._center = this._getMatProperty('center');
                this._blur = this._getMatProperty('blur');
            }
            this._initSlider();
        }
    }

    show(option: PanelShowOption): void {
        option.onShowed();
    }
    hide(option: PanelHideOption): void {
        option.onHided();
    }

    private _initSlider() {
        if (this.whRadioSlider) {
            this.whRadioSlider.progress = this._whRadio;
            this.whRadioSlider.getComponentInChildren(Label).string = `宽高比 ${this._whRadio}`;
        }
        if (this.radiusSlider) {
            this.radiusSlider.progress = this._radius;
            this.radiusSlider.getComponentInChildren(Label).string = `光圈半径 ${this._radius}`;
        }
        if (this.centerXSlider) {
            this.centerXSlider.progress = this._center.x;
            this.centerXSlider.getComponentInChildren(Label).string = `光圈中心x ${this._center.x}`;
        }
        if (this.centerYSlider) {
            this.centerYSlider.progress = this._center.y;
            this.centerYSlider.getComponentInChildren(Label).string = `光圈中心y ${this._center.y}`;
        }
        if (this.blurSlider) {
            this.blurSlider.progress = this._blur;
            this.blurSlider.getComponentInChildren(Label).string = `光圈模糊程度 ${this._blur}`;
        }
    }

    onSilderWhRadio(slider: Slider) {
        this._whRadio = slider.progress * 1.0;
        this.whRadioSlider.getComponentInChildren(Label).string = `宽高比 ${this._whRadio}`;
        this._setMatProp('wh_ratio', this._whRadio);
    }
    onSilderRadius(slider: Slider) {
        this._radius = slider.progress * 1.0;
        this.radiusSlider.getComponentInChildren(Label).string = `光圈半径 ${this._radius}`;
        this._setMatProp('radius', this._radius);
    }
    onSilderBlur(slider: Slider) {
        this._blur = slider.progress * 1.0;
        this.blurSlider.getComponentInChildren(Label).string = `光圈模糊程度 ${this._blur}`;
        this._setMatProp('blur', this._blur);
    }
    onSilderCenterX(slider: Slider) {
        this._center = v2(slider.progress * 1.0, this._center.y);
        this.centerXSlider.getComponentInChildren(Label).string = `光圈中心x ${this._center.x}`;
        this._setMatProp('center', this._center);
    }
    onSilderCenterY(slider: Slider) {
        this._center = v2(this._center.x, slider.progress * 1.0);
        this.centerYSlider.getComponentInChildren(Label).string = `光圈中心y ${this._center.y}`;
        this._setMatProp('center', this._center);
    }

    private _setMatProp(prop: string, value: number | Vec2) {
        console.log(prop, value);
        if (this.sprite) {
            let pass = this.sprite.materials[0].passes[0];
            if (pass) {
                let handle = pass.getHandle(prop);
                pass.setUniform(handle, value);
            }
        }
        if (this._material) {
            this._material.setProperty(prop, value);
        }
    }

    private _getMatProperty(type: string) {
        let prop: any = null;
        if (this.sprite) {
            if (type === 'wh_ratio' || type === 'radius' || type === 'blur') {
                prop = 0;
            }
            else if (type === 'center') {
                prop = new Vec2();
            }
            let pass = this.sprite.materials[0].passes[0];
            if (pass) {
                let handle = pass.getHandle(type);
                prop = pass.getUniform(handle, prop);
            }
        }
        return prop;
    }
}