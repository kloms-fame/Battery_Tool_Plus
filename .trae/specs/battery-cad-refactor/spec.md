# Battery Pack CAD Runtime Core - Product Requirement Document

## Overview
- **Summary**: 将现有的玩具级代码重构为工业级 CAD 架构，实现完整的核心运行时引擎，包括数据模型、几何引擎、事务型存储、场景图投影、历史系统和交互调度等核心模块。
- **Purpose**: 为未来万级数据渲染、3D 化扩展和多人协同编辑打下坚实的架构基础，杜绝面条代码，确保系统生命周期长达 5-10 年。
- **Target Users**: CAD 架构师、工业级应用开发者、电池包设计工程师

## Goals
- 建立完整的工业级 CAD 核心运行时引擎架构
- 实现纯 JSON Serializable 的数据驱动设计，为 CRDT 协同做准备
- 构建基于矩阵的几何数学引擎
- 实现事务型数据中心与历史管理系统
- 建立场景图投影层与脏标记系统
- 实现交互调度运行时与指针捕获机制

## Non-Goals (Out of Scope)
- 不实现 WebGL / Three.js 3D 渲染（架构预留，后续迭代）
- 不接入 Yjs/Automerge 多人协同（架构预留，后续迭代）
- 不实现 DXF 导入导出功能
- 不添加额外 UI 功能（保持现有 UI 不变）
- 不进行性能优化（架构设计优先考虑可扩展性）

## Background & Context
- 当前实现是基于 Konva.js 的玩具级代码，采用面条式逻辑
- 数据与视图耦合严重，无法支持复杂扩展
- 架构已在严格执行任务.md 中完整设计
- 现有功能包括：电芯添加、矩阵生成、网格吸附、连线绘制、视角切换

## Functional Requirements
- **FR-1**: 实现完整的核心领域模型（Core Schema），包含 CellElement、NickelElement、GroupElement 等类型
- **FR-2**: 构建几何数学引擎（Geometry Engine），包含 Vector2、Matrix2D、BoundingBox、Intersection
- **FR-3**: 实现事务型数据中心（Store System），支持 Transaction、ChangeSet 和订阅机制
- **FR-4**: 建立场景图投影层（RuntimeNode），支持脏标记传导和矩阵缓存
- **FR-5**: 实现历史管理系统（History System），支持 Undo/Redo 和指令合并
- **FR-6**: 构建交互调度运行时（Interaction Runtime），包含 Pointer Capture 和 Input Pipeline

## Non-Functional Requirements
- **NFR-1**: 所有元素必须是纯 JSON Serializable 的 Record，不能是 class 实例
- **NFR-2**: 必须通过 Matrix First 设计避免三角函数级联计算
- **NFR-3**: 数据修改必须通过 Transaction 进行，禁止直接修改
- **NFR-4**: 架构必须清晰分离各层职责（Core、Geometry、Store、Runtime、History、Interaction）

## Constraints
- **Technical**: 使用 TypeScript，保持与现有 Konva.js 渲染的兼容性
- **Business**: 必须严格遵循严格执行任务.md 中的架构设计，不得自主修改
- **Dependencies**: 无外部依赖（除现有 Konva.js）

## Assumptions
- 现有 UI 层可以适配新的核心架构
- 现有的 packData 结构可以逐步迁移到新的 Store 系统
- TypeScript 是可接受的开发语言

## Acceptance Criteria

### AC-1: 核心数据模型完整实现
- **Given**: 严格执行任务.md 中的元素 Schema 定义
- **When**: 创建 BaseElement、CellElement、NickelElement、GroupElement 类型
- **Then**: 所有类型必须符合 JSON Schema 规范，使用 parentId 维持扁平结构
- **Verification**: `programmatic`

### AC-2: Matrix2D 几何引擎实现
- **Given**: 矩阵乘法、逆矩阵、坐标变换的需求
- **When**: 实现 Matrix2D 类，使用 Float32Array
- **Then**: 必须支持 identity、multiply、invert、transformPoint 操作
- **Verification**: `programmatic`

### AC-3: 事务型数据中心可用
- **Given**: 需要事务保护的需求
- **When**: 实现 BatteryCADStore 类，包含 beginTransaction、commitTransaction、patchElement
- **Then**: 所有数据修改必须在事务内进行，修改后通知订阅者
- **Verification**: `programmatic`

### AC-4: 场景图脏标记系统工作
- **Given**: 需要高效更新的场景图
- **When**: 实现 RuntimeNode 类，包含脏标记位掩码
- **Then**: 修改父节点时能正确向下传导 WORLD_MATRIX 脏标记
- **Verification**: `programmatic`

### AC-5: 历史管理与 Undo/Redo
- **Given**: 需要撤销/重做功能
- **When**: 实现 HistoryManager 和 ICommand 接口
- **Then**: 支持命令执行、撤销、重做，支持指令合并
- **Verification**: `programmatic`

### AC-6: 交互调度与指针捕获
- **Given**: 需要统一的事件处理
- **When**: 实现 InteractionScheduler 和 PointerCaptureManager
- **Then**: 支持全局拦截、指针锁、工具状态机
- **Verification**: `programmatic`

## Open Questions
- [ ] 是否需要完整实现 Vector2、BoundingBox、Intersection（教程中提到但代码示例不完全）？
- [ ] 是否需要实现 RuntimeGraphManager 来管理完整的树状结构？
- [ ] 是否需要实现具体的 Command 子类（如 MoveCommand、AddElementCommand）？
