import { _decorator, Component, gfx, Node, renderer, SkinnedMeshRenderer, Texture2D } from 'cc';
const { ccclass, property } = _decorator;

export enum ModelDissolveType {
    Dissolve = 0,
    DissolveUp = 1,
    DissolveExpand = 2
}
@ccclass('FoxModelDissovle')
export class FoxModelDissovle extends Component {
    @property(SkinnedMeshRenderer)
    foxSkinMeshRender: SkinnedMeshRenderer = null;
    @property(Texture2D)
    private txtNoise1: Texture2D;
    @property(Texture2D)
    private txtNoise2: Texture2D;

    private _pass: renderer.Pass = null;
    private _dissolve: boolean = false;

    private _dissolveThresholdHandle: number = -1;
    private _dissolveThresholdTyeHandle: number = -1;
    private _dissolveType2Handle: number = -1;
    private _dissolveNoiseMapBinding: number = -1;
    private _dissolveThreshold: number = 0.0;

    protected start(): void {
        if (!this._pass && this.foxSkinMeshRender) {
            this._pass = this.foxSkinMeshRender.material.passes[0];
            this._initHandles(this._pass);
        }
    }

    protected update(dt: number): void {
        if (!this._dissolve) {
            return;
        }
        if (!this._pass) {
            return;
        }

        this._dissolveThreshold += 0.5 * dt;
        if (this._dissolveThreshold > 1) {
            this._dissolveThreshold = 0;
        }
        this._setDissolveThreshold();

        if (0 === this._dissolveThreshold) {
            this._dissolve = false;
        }
    }

    private _setDissolveThreshold() {
        if (this._dissolve && this._pass) {
            this._pass.setUniform(this._dissolveThresholdHandle, this._dissolveThreshold);
            this._pass.update();
        }
    }

    private _initHandles(pass: renderer.Pass) {
        if (-1 == this._dissolveThresholdHandle) {
            this._dissolveThresholdHandle = pass.getHandle('dissolveThreshold')
        }
        if (-1 == this._dissolveThresholdTyeHandle) {
            this._dissolveThresholdTyeHandle = pass.getHandle('dissolveOffsetDir', 3, gfx.Type.FLOAT);
        }
        if (-1 == this._dissolveType2Handle) {
            this._dissolveType2Handle = pass.getHandle('dissolveParams2', 0, gfx.Type.FLOAT);
        }
        if (-1 == this._dissolveNoiseMapBinding) {
            this._dissolveNoiseMapBinding = pass.getBinding('dissolveMap');
        }
    }

    public doDissolve(type: ModelDissolveType) {
        this._dissolve = true;
        if (this._pass) {
            this._dissolveThreshold = 0;
            this._setDissolveThreshold();

            let dissolveOffsetDir = 0.0;
            let dissolveParams2 = 0.0;
            let dissolveMap = null;
            switch (type) {
                case ModelDissolveType.Dissolve:
                    dissolveOffsetDir = 1.0;
                    dissolveParams2 = 1.0;
                    dissolveMap = this.txtNoise1?.getGFXTexture()!;
                    break;
                case ModelDissolveType.DissolveUp:
                    dissolveOffsetDir = 1.0;
                    dissolveParams2 = 0.0;
                    dissolveMap = this.txtNoise2?.getGFXTexture()!;
                    break;
                case ModelDissolveType.DissolveExpand:
                    dissolveOffsetDir = 0.0;
                    dissolveParams2 = 0.0;
                    dissolveMap = this.txtNoise2?.getGFXTexture()!;
                    break;
            }
            this._pass.setUniform(this._dissolveThresholdTyeHandle, dissolveOffsetDir);
            this._pass.setUniform(this._dissolveType2Handle, dissolveParams2);
            this._pass.bindTexture(this._dissolveNoiseMapBinding, dissolveMap);
            this._pass.update();
        }
    }
}