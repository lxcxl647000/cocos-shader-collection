import PanelRouter from "./lib/router/PanelRouter";

/**
 * 框架接口
 */
export interface FrameworkInterface {
    /**
     * 面板路由器接口
     */
    panelRouter: PanelRouter;
}

/**
 * 框架入口
 */
export const qc: FrameworkInterface = {
    panelRouter: new PanelRouter(),
};
