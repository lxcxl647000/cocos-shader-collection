import EventManager from "./lib/eventmanager/EventManager";
import { EventManagerInterface } from "./lib/eventmanager/EventManagerInterface";
import PanelRouter from "./lib/router/PanelRouter";

/**
 * 框架接口
 */
export interface FrameworkInterface {
    /**
    * 事件广播、监听、注销管理器接口
    */
    eventManager: EventManagerInterface;
    /**
     * 面板路由器接口
     */
    panelRouter: PanelRouter;
}

/**
 * 框架入口
 */
export const qc: FrameworkInterface = {
    eventManager: new EventManager(),
    panelRouter: new PanelRouter(),
};
