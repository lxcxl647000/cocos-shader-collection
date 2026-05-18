import { _decorator, Component, Node } from "cc";
import { qc } from "../framework/qc";
import { PanelConfigs } from "../configs/PanelConfigs";
const { ccclass, property } = _decorator;

@ccclass
export default class MainSceneCtrl extends Component {
    @property(Node)
    rootLayerNode: Node = null;

    onLoad() {
        // 初始化面板路由器
        qc.panelRouter.init(this.rootLayerNode);
    }

    async start() {
        qc.panelRouter.showPanel({
            panel: PanelConfigs.MainPanel,
        });
    }
}