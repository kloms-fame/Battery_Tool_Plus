# Battery Pack CAD Runtime Core - The Implementation Plan (Decomposed and Prioritized Task List)

## [x] Task 1: 项目初始化与目录结构搭建
- **Priority**: P0
- **Depends On**: None
- **Description**:
  - 创建完整的工程目录结构（src/core, src/geometry, src/store, src/runtime, src/history, src/interaction 等）
  - 初始化 TypeScript 配置（tsconfig.json）
  - 确定构建方案
- **Acceptance Criteria Addressed**: [NFR-4]
- **Test Requirements**:
  - `programmatic` TR-1.1: 目录结构与严格执行任务.md 中定义的完全一致
  - `human-judgement` TR-1.2: tsconfig.json 配置合理，支持目标语法特性
- **Notes**: 确保目录结构清晰分离各层职责

## [x] Task 2: 核心领域模型（Core Schema）实现
- **Priority**: P0
- **Depends On**: Task 1
- **Description**:
  - 实现 ElementType 枚举
  - 实现 BaseElement 接口
  - 实现 CellElement、NickelElement、GroupElement 接口
  - 实现 AnyElement 联合类型
- **Acceptance Criteria Addressed**: [FR-1, AC-1, NFR-1]
- **Test Requirements**:
  - `programmatic` TR-2.1: 所有类型定义与严格执行任务.md 完全一致
  - `programmatic` TR-2.2: 验证类型可以正确序列化为 JSON
  - `human-judgement` TR-2.3: 类型使用 parentId 维持扁平结构而非嵌套
- **Notes**: 元素必须是纯 interface/type，不能是 class

## [x] Task 3: Matrix2D 几何引擎实现
- **Priority**: P0
- **Depends On**: Task 1
- **Description**:
  - 实现 Matrix2D 类，使用 Float32Array
  - 实现 identity() 静态方法
  - 实现 multiply() 矩阵乘法
  - 实现 invert() 矩阵求逆
  - 实现 transformPoint() 坐标变换
- **Acceptance Criteria Addressed**: [FR-2, AC-2, NFR-2]
- **Test Requirements**:
  - `programmatic` TR-3.1: Matrix2D 类与严格执行任务.md 完全一致
  - `programmatic` TR-3.2: 验证矩阵乘法的正确性
  - `programmatic` TR-3.3: 验证坐标变换的正确性
- **Notes**: 按严格执行任务.md 中的实现，先不实现 Vector2、BoundingBox、Intersection

## [x] Task 4: 事务型数据中心（Store System）实现
- **Priority**: P0
- **Depends On**: Task 2
- **Description**:
  - 实现 ChangeSet 接口/类型
  - 实现 BatteryCADStore 类
  - 实现 beginTransaction()、commitTransaction()
  - 实现 patchElement() 方法
  - 实现订阅/通知机制
- **Acceptance Criteria Addressed**: [FR-3, AC-3, NFR-3]
- **Test Requirements**:
  - `programmatic` TR-4.1: BatteryCADStore 与严格执行任务.md 完全一致
  - `programmatic` TR-4.2: 验证事务机制（不在事务内修改会报错）
  - `programmatic` TR-4.3: 验证订阅者能正确收到变更通知
- **Notes**: 确保所有数据修改必须通过事务

## [x] Task 5: 场景图投影层（RuntimeNode）实现
- **Priority**: P0
- **Depends On**: Task 2, Task 3
- **Description**:
  - 实现 DirtyFlags 枚举（位掩码）
  - 实现 RuntimeNode 类
  - 实现 markWorldMatrixDirty() 脏值传导
  - 实现 localMatrix 和 worldMatrix 缓存
- **Acceptance Criteria Addressed**: [FR-4, AC-4]
- **Test Requirements**:
  - `programmatic` TR-5.1: RuntimeNode 与严格执行任务.md 完全一致
  - `programmatic` TR-5.2: 验证脏标记能正确向下传导
  - `programmatic` TR-5.3: 验证不会重复标记（提前返回）
- **Notes**: 先不实现 RuntimeGraphManager，专注于单个节点和子节点关系

## [ ] Task 6: 历史管理系统（History System）实现
- **Priority**: P1
- **Depends On**: Task 4
- **Description**:
  - 实现 ICommand 接口（execute/undo/merge）
  - 实现 HistoryManager 类
  - 实现 undo()、redo()、push() 方法
  - 实现指令合并逻辑
- **Acceptance Criteria Addressed**: [FR-5, AC-5]
- **Test Requirements**:
  - `programmatic` TR-6.1: HistoryManager 和 ICommand 与严格执行任务.md 完全一致
  - `programmatic` TR-6.2: 验证 Undo/Redo 基本功能
  - `programmatic` TR-6.3: 验证指令合并能正常工作
- **Notes**: 先不实现具体 Command 子类

## [x] Task 7: 交互调度运行时（Interaction Runtime）实现
- **Priority**: P1
- **Depends On**: None
- **Description**:
  - 实现 CadPointerEvent 接口
  - 实现 PointerCaptureManager 类
  - 实现 InteractionScheduler 类骨架
- **Acceptance Criteria Addressed**: [FR-6, AC-6]
- **Test Requirements**:
  - `programmatic` TR-7.1: 所有类型和类与严格执行任务.md 完全一致
  - `programmatic` TR-7.2: 验证指针捕获机制（setCapture/releaseCapture）
  - `human-judgement` TR-7.3: 交互调度器架构清晰，预留扩展空间
- **Notes**: 按严格执行任务.md 实现骨架即可，不需要完整实现所有交互逻辑

## [/] Task 8: 整合验证与文档完善
- **Priority**: P1
- **Depends On**: Task 2, 3, 4, 5, 6, 7
- **Description**:
  - 创建 index.ts 或主入口文件
  - 导出所有公共类型和类
  - 编写基本使用示例
- **Acceptance Criteria Addressed**: [所有 AC]
- **Test Requirements**:
  - `human-judgement` TR-8.1: 所有模块可以正常导入导出
  - `human-judgement` TR-8.2: 代码结构清晰，符合工业级标准
  - `programmatic` TR-8.3: TypeScript 编译无错误
- **Notes**: 确保整体架构与严格执行任务.md 一致
