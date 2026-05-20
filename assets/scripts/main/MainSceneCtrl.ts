import { _decorator, Component, Node, Vec3 } from "cc";
import { qc } from "../framework/qc";
import { PanelConfigs } from "../configs/PanelConfigs";
import EventDef from "../constants/EventDef";
const { ccclass, property } = _decorator;

@ccclass
export default class MainSceneCtrl extends Component {
    @property(Node)
    rootLayerNode: Node = null;
    @property(Node)
    layer3D: Node = null;

    onLoad() {
        // 初始化面板路由器
        qc.panelRouter.init(this.rootLayerNode);

        qc.eventManager.on(EventDef.Add3DObject, this._add3DObject, this);
    }

    async start() {
        qc.panelRouter.showPanel({
            panel: PanelConfigs.MainPanel,
        });
    }

    private _add3DObject(data: { node: Node, pos: Vec3, scale: Vec3 }) {
        this.layer3D.addChild(data.node);
        data.node.setPosition(data.pos);
        data.node.setScale(data.scale);
    }
}