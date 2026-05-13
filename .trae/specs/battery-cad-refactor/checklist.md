# Battery Pack CAD Runtime Core - Verification Checklist

## 项目初始化检查
- [x] 目录结构与严格执行任务.md 完全一致：src/core, src/geometry, src/store, src/runtime, src/history, src/interaction
- [x] tsconfig.json 已正确配置，支持 TypeScript 编译
- [x] 项目可以正常初始化

## 核心领域模型检查
- [x] ElementType 枚举正确定义（cell, nickel, group, bms）
- [x] BaseElement 接口包含所有必需字段（id, type, parentId, isLocked, isVisible, zIndex, x, y, rotation, scaleX, scaleY, meta）
- [x] CellElement、NickelElement、GroupElement 正确继承/扩展 BaseElement
- [x] AnyElement 联合类型正确定义
- [x] 所有元素是纯 JSON Serializable 的，没有 class 实例

## 几何引擎检查
- [x] Matrix2D 类使用 Float32Array 存储
- [x] identity() 静态方法返回单位矩阵
- [x] multiply() 矩阵乘法实现正确
- [x] invert() 矩阵求逆实现正确（包括不可逆情况的处理）
- [x] transformPoint() 坐标变换实现正确

## 事务型数据中心检查
- [x] BatteryCADStore 包含 elements Map 存储
- [x] beginTransaction() 和 commitTransaction() 正确实现事务机制
- [x] patchElement() 必须在事务内执行，否则抛出错误
- [x] ChangeSet 包含 added、updated、deleted
- [x] 订阅者机制正确，commit 后能收到通知
- [x] getSnapshot() 方法已添加
- [x] addElement() 方法已添加

## 场景图投影层检查
- [x] DirtyFlags 位掩码正确定义（CLEAN, LOCAL_MATRIX, WORLD_MATRIX, BOUNDS, VISIBILITY）
- [x] RuntimeNode 包含 parent、children、dirtyFlags、localMatrix、worldMatrix
- [x] markWorldMatrixDirty() 正确向下传导脏标记
- [x] markWorldMatrixDirty() 对已脏节点提前返回，避免重复遍历

## 历史管理系统检查
- [x] ICommand 接口包含 execute()、undo()、可选的 merge()
- [x] HistoryManager 包含 undoStack、redoStack、store
- [x] push() 方法能正确压入命令，清空 redoStack
- [x] undo() 和 redo() 能正确执行
- [x] 指令合并逻辑正确（如果 lastCommand.merge 存在且返回 true）

## 交互调度运行时检查
- [x] CadPointerEvent 接口定义正确（worldX, worldY, isAltDown, isSpaceDown, rawEvent）
- [x] PointerCaptureManager 包含 activeCaptureId，实现 setCapture/releaseCapture/getCaptureOwner
- [x] InteractionScheduler 包含 captureManager 和 activeTool
- [x] onPointerMove 包含全局拦截、指针锁优先、工具状态机分发的逻辑骨架
- [x] onPointerDown() 和 onPointerUp() 方法已添加
- [x] setActiveTool() 方法已添加
- [x] InputPipeline 已实现，事件归一化功能正常

## 渲染引擎检查
- [x] KonvaManager 已实现，支持增量渲染
- [x] nodeMap 实现 O(1) 更新
- [x] applyChangeSet() 支持增量补丁更新
- [x] CellTool 已实现，支持放置电芯功能

## 整体架构检查
- [x] 各层职责清晰分离，没有跨层耦合
- [x] 所有代码与严格执行任务.md 中的代码示例一致
- [x] TypeScript 编译无错误
- [x] 架构为未来 CRDT、3D 化、WebWorker 预留了扩展空间
- [x] MVP 核心闭环已打通：事件 -> 调度器 -> 工具 -> Store -> 原生 Konva
