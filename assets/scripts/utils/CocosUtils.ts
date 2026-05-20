import { Asset, AssetManager, assetManager, ImageAsset, Node, sp, Sprite, SpriteFrame, sys, Texture2D, tween, UITransform, v3, Vec3 } from "cc";
import AssetLoader from "../framework/lib/asset/AssetLoader";
import Constant from "../constants/Constant";

export default class CocosUtils {
    static spriteFrameMap: Map<string, SpriteFrame> = new Map<string, SpriteFrame>();

    /**
     * 通过目标节点的世界坐标转换成需要设置的节点的ui坐标
     * @param node 
     * @param target 
     * @returns 
     */
    public static setNodeToTargetPos(node: Node, target: Node): Vec3 {
        let pos = new Vec3(0, 0, 0);
        if (!node || !target || !node.parent) {
            return pos;
        }
        let targetUITransform = target.getComponent(UITransform);
        if (!targetUITransform) {
            return pos;
        }
        let nodeParentUITransform = node.parent.getComponent(UITransform);
        if (!nodeParentUITransform) {
            return pos;
        }
        let targetWorldPos = targetUITransform.convertToWorldSpaceAR(new Vec3(0, 0, 0));
        pos = nodeParentUITransform.convertToNodeSpaceAR(targetWorldPos);
        return pos;
    }

    /**
     * 加载远程图片
     * @param url 
     * @param sprite 
     */
    public static loadRemoteTexture(url: string, sprite: Sprite, ext: string = '') {
        if (sys.platform !== sys.Platform.DESKTOP_BROWSER) {
            assetManager.loadRemote<ImageAsset>(url, { ext }, function (err, imageAsset) {
                if (err) {
                    console.log(err);
                    return;
                }
                CocosUtils.setImageAsset(imageAsset, sprite);
            });
        }
    }

    /**
     * 从自定义bundle里动态加载图片
     * @param bundleName 
     * @param path 
     * @param sprite 
     */
    public static loadTextureFromBundle(bundleName: string, path: string, sprite: Sprite, cb?: Function) {
        CocosUtils.loadFromBundle<ImageAsset>(bundleName, path, Asset).then((imageAsset: ImageAsset) => {
            if (imageAsset) {
                CocosUtils.setImageAsset(imageAsset, sprite);
                cb && cb();
            }
        });
    }

    static setImageAsset(imageAsset: ImageAsset, sprite: Sprite) {
        if (imageAsset) {
            let spriteFrame = CocosUtils.spriteFrameMap.get(imageAsset.uuid);
            if (sprite && sprite.spriteFrame && sprite.spriteFrame.texture) {
                // 如果当前sprite的spriteframe是已经动态赋值并且和需要替换的spriteframe相同则不用释放也不用加载赋值保持不变，引用计数也不变
                if (spriteFrame && spriteFrame[Constant.SpriteFrameMapKey] === sprite.spriteFrame[Constant.SpriteFrameMapKey]) {
                    return;
                }
                CocosUtils.releaseTexture(sprite);
            }
            if (!spriteFrame) {
                spriteFrame = new SpriteFrame();
                let texture = new Texture2D();
                texture.image = imageAsset;
                spriteFrame.texture = texture;
                spriteFrame[Constant.SpriteFrameMapKey] = imageAsset.uuid;
                imageAsset.addRef();
                CocosUtils.spriteFrameMap.set(imageAsset.uuid, spriteFrame);
            }
            if (sprite) {
                sprite.onDestroy = () => {
                    if (sprite && sprite.spriteFrame) {
                        const key = sprite.spriteFrame[Constant.SpriteFrameMapKey];
                        if (key) {
                            const sf = CocosUtils.spriteFrameMap.get(key);
                            if (sf && sf.refCount > 0) {
                                CocosUtils.releaseTexture(sprite);
                            }
                        }
                    }
                };

                sprite.spriteFrame = spriteFrame;
                spriteFrame.addRef();
            }
        }
    }

    public static releaseTexture(sprite: Sprite) {
        if (sprite && sprite.spriteFrame && sprite.spriteFrame.texture && sprite.spriteFrame[Constant.SpriteFrameMapKey]) {
            const key = sprite.spriteFrame[Constant.SpriteFrameMapKey];
            let sf = CocosUtils.spriteFrameMap.get(key);
            if (sf && sf.refCount > 0) {
                sf.decRef();
                if (sf.refCount <= 0) {
                    let tex = sf.texture as Texture2D;
                    // 如果已加入动态合图，必须取原始的Texture2D
                    if (sf.packable) {
                        tex = sf.original?._texture as Texture2D;
                    }
                    if (tex) {
                        tex.image && tex.image.decRef();
                        tex.destroy();
                    }
                    sf.destroy();
                    CocosUtils.spriteFrameMap.delete(key);
                }
                if (sprite.spriteFrame) {
                    sprite.spriteFrame = null;
                }
            }
        }
    }

    public static loadFromBundle<T extends Asset>(bundleName: string, path: string, type: typeof Asset): Promise<T> {
        return new Promise<T>((resolve, reject) => {
            let loadBundle = (bundle: AssetManager.Bundle) => {
                bundle.load(path, type, (error: Error, resLoad: T) => {
                    error ? resolve(null) : resolve(resLoad);
                });
            };
            let bundle: AssetManager.Bundle = assetManager.getBundle(bundleName);
            if (bundle == null) {
                AssetLoader.loadBundle(bundleName).then((bundle: AssetManager.Bundle) => {
                    loadBundle(bundle);
                }).catch((error: Error) => {
                    resolve(null);
                });
            } else {
                loadBundle(bundle);
            }
        });
    }

    // 打开弹窗动画
    public static openPopAnimation(totalNode: Node, cb: Function) {
        if (totalNode) {
            if (totalNode) {
                totalNode.setScale(0.3, 0.3);
                tween(totalNode)
                    .to(5 / 30, { scale: new Vec3(1, 1, 1) }, { easing: 'sineInOut' })
                    .to(4 / 30, { scale: new Vec3(.95, .95, 1) }, { easing: 'sineInOut' })
                    .to(4 / 30, { scale: new Vec3(1, 1, 1) }, { easing: 'sineInOut' })
                    .call(() => {
                        cb && cb();
                    })
                    .start();
            }
        }
        else {
            cb && cb();
        }
    }

    // 关闭弹窗动画
    public static closePopAnimation(totalNode: Node, cb: Function) {
        if (totalNode) {
            if (totalNode) {
                tween(totalNode)
                    .to(5 / 30, { scale: Vec3.ZERO }, { easing: 'sineInOut' })
                    .call(() => {
                        cb && cb();
                    })
                    .start();
            }
        }
        else {
            cb && cb();
        }
    }

    // 贝塞尔曲线
    public static bezierTo(target: any, duration: number, from: Vec3, c1: Vec3, c2: Vec3, to: Vec3, opts: any) {
        opts = opts || Object.create(null);
        let twoBezier = (t: number, p1: Vec3, cp1: Vec3, cp2: Vec3, p2: Vec3) => {
            let x =
                p1.x * (1 - t) * (1 - t) * (1 - t) +
                3 * cp1.x * t * (1 - t) * (1 - t) +
                3 * cp2.x * t * t * (1 - t) +
                p2.x * t * t * t;
            let y =
                p1.y * (1 - t) * (1 - t) * (1 - t) +
                3 * cp1.y * t * (1 - t) * (1 - t) +
                3 * cp2.y * t * t * (1 - t) +
                p2.y * t * t * t;
            return v3(x, y, 0);
        };
        opts.onUpdate = (arg: Vec3, ratio: number) => {
            target.position = twoBezier(ratio, from, c1, c2, to);
        };
        return tween(target).to(duration, {}, opts);
    }

    // 向上升起界面动画
    public static upPanelAnimation(totalNode: Node, distance: number, cb: Function) {
        if (totalNode) {
            if (totalNode) {
                tween(totalNode)
                    .to(10 / 30, { position: new Vec3(totalNode.position.x, totalNode.position.y + distance, totalNode.position.z) }, { easing: 'sineInOut' })
                    .call(() => {
                        cb && cb();
                    })
                    .start();
            }
        }
        else {
            cb && cb();
        }
    }

    // 向下下落界面动画
    public static downPanelAnimation(totalNode: Node, distance: number, cb: Function) {
        if (totalNode) {
            if (totalNode) {
                let pos = totalNode.position.clone();
                tween(totalNode)
                    .to(10 / 30, { position: new Vec3(pos.x, pos.y - distance, pos.z) }, { easing: 'sineInOut' })
                    .call(() => {
                        cb && cb();
                    })
                    .start();
            }
        }
        else {
            cb && cb();
        }
    }

    // 播放骨骼动画
    public static playSkeletonAni(skeleton: sp.Skeleton, name: string, loop: boolean, endCB: Function) {
        if (skeleton) {
            if (endCB) {
                skeleton.setCompleteListener(() => {
                    endCB();
                    skeleton.setCompleteListener(null);
                });
            }
            skeleton.setAnimation(0, name, loop);
        }
    }
}