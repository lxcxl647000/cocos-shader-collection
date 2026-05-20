import { PanelConfig } from "../framework/lib/router/PanelConfig";
import { BundleConfigs } from "./BundleConfigs";

/**
 * 面板图层层级（层级大的显示在最前面）
 */
export enum PanelLayerEnum {
    /**
     * 普通界面
     */
    UILayer = 200,

    /**
     * 弹窗层级
     */
    PopLayer = 201,
    /**
     * 弹窗层级
     */
    PopLayer1 = 202,
}

/**
 * 游戏面板配置
 */
export const PanelConfigs = {
    // ///////////////////////////////////////////////////////
    // 普通页面层级

    /**
     * 主界面
     */
    MainPanel: <PanelConfig>{
        prefabPath: `${BundleConfigs.MainPanel}/prefabs/MainPanel`,
        layerZIndex: PanelLayerEnum.UILayer,
        index: 0,
    },

    // ///////////////////////////////////////////////////////
    // 弹窗层级
    SpriteAblation: <PanelConfig>{
        prefabPath: `${BundleConfigs.SpriteAblation}/prefabs/SpriteAblation`,
        layerZIndex: PanelLayerEnum.PopLayer,
        index: 0,
    },
    ButtonAmbilight: <PanelConfig>{
        prefabPath: `${BundleConfigs.ButtonAmbilight}/prefabs/ButtonAmbilight`,
        layerZIndex: PanelLayerEnum.PopLayer,
        index: 0,
    },
    CircleAvatar: <PanelConfig>{
        prefabPath: `${BundleConfigs.CircleAvatar}/prefabs/CircleAvatar`,
        layerZIndex: PanelLayerEnum.PopLayer,
        index: 0,
    },
    Dissolve: <PanelConfig>{
        prefabPath: `${BundleConfigs.Dissolve}/prefabs/Dissolve`,
        layerZIndex: PanelLayerEnum.PopLayer,
        index: 0,
        destroy: true,
    },
    DrawCard: <PanelConfig>{
        prefabPath: `${BundleConfigs.DrawCard}/prefabs/DrawCard`,
        layerZIndex: PanelLayerEnum.PopLayer,
        index: 0,
        destroy: true,
    },
    Transition: <PanelConfig>{
        prefabPath: `${BundleConfigs.Transition}/prefabs/Transition`,
        layerZIndex: PanelLayerEnum.PopLayer,
        index: 0,
        destroy: true,
    },
    ReelUnfoldingClosing: <PanelConfig>{
        prefabPath: `${BundleConfigs.ReelUnfoldingClosing}/prefabs/ReelUnfoldingClosing`,
        layerZIndex: PanelLayerEnum.PopLayer,
        index: 0,
        destroy: true,
    },
    ModelDissolve: <PanelConfig>{
        prefabPath: `${BundleConfigs.ModelDissolve}/prefabs/ModelDissolve`,
        layerZIndex: PanelLayerEnum.PopLayer,
        index: 0,
        destroy: true,
    },
};
