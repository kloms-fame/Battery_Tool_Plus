# Battery Pack CAD Runtime Core - Verification Checklist

## 项目初始化检查
- [ ] 目录结构与严格执行任务.md 完全一致：src/core, src/geometry, src/store, src/runtime, src/history, src/interaction
- [ ] tsconfig.json 已正确配置，支持 TypeScript 编译
- [ ] 项目可以正常初始化

## 核心领域模型检查
- [ ] ElementType 枚举正确定义（cell, nickel, group, bms）
- [ ] BaseElement 接口包含所有必需字段（id, type, parentId, isLocked, isVisible, zIndex, x, y, rotation, scaleX, scaleY, meta）
- [ ] CellElement、NickelElement、GroupElement 正确继承/扩展 BaseElement
- [ ] AnyElement 联合类型正确定义
- [ ] 所有元素是纯 JSON Serializable 的，没有 class 实例

## 几何引擎检查
- [ ] Matrix2D 类使用 Float32Array 存储
- [ ] identity() 静态方法返回单位矩阵
- [ ] multiply() 矩阵乘法实现正确
- [ ] invert() 矩阵求逆实现正确（包括不可逆情况的处理）
- [ ] transformPoint() 坐标变换实现正确

## 事务型数据中心检查
- [ ] BatteryCADStore 包含 elements Map 存储
- [ ] beginTransaction() 和 commitTransaction() 正确实现事务机制
- [ ] patchElement() 必须在事务内执行，否则抛出错误
- [ ] ChangeSet 包含 added、updated、deleted
- [ ] 订阅者机制正确，commit 后能收到通知

## 场景图投影层检查
- [ ] DirtyFlags 位掩码正确定义（CLEAN, LOCAL_MATRIX, WORLD_MATRIX, BOUNDS, VISIBILITY）
- [ ] RuntimeNode 包含 parent、children、dirtyFlags、localMatrix、worldMatrix
- [ ] markWorldMatrixDirty() 正确向下传导脏标记
- [ ] markWorldMatrixDirty() 对已脏节点提前返回，避免重复遍历

## 历史管理系统检查
- [ ] ICommand 接口包含 execute()、undo()、可选的 merge()
- [ ] HistoryManager 包含 undoStack、redoStack、store
- [ ] push() 方法能正确压入命令，清空 redoStack
- [ ] undo() 和 redo() 能正确执行
- [ ] 指令合并逻辑正确（如果 lastCommand.merge 存在且返回 true）

## 交互调度运行时检查
- [ ] CadPointerEvent 接口定义正确（worldX, worldY, isAltDown, isSpaceDown, rawEvent）
- [ ] PointerCaptureManager 包含 activeCaptureId，实现 setCapture/releaseCapture/getCaptureOwner
- [ ] InteractionScheduler 包含 captureManager 和 activeTool
- [ ] onPointerMove 包含全局拦截、指针锁优先、工具状态机分发的逻辑骨架

## 整体架构检查
- [ ] 各层职责清晰分离，没有跨层耦合
- [ ] 所有代码与严格执行任务.md 中的代码示例一致
- [ ] TypeScript 编译无错误
- [ ] 架构为未来 CRDT、3D 化、WebWorker 预留了扩展空间
