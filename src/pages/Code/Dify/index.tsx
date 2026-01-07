import React, { useState, useCallback, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-components';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
  Node,
  Edge,
} from 'reactflow';
import 'reactflow/dist/style.css';
import './index.less';

// 自定义节点类型
import StartNode from './nodes/StartNode';
import LLMNode from './nodes/LLMNode';
import ConditionNode from './nodes/ConditionNode';

// 定义节点类型映射
const nodeTypes = {
  start: StartNode,
  llm: LLMNode,
  condition: ConditionNode,
};

// 初始节点和边
const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];

const Dify: React.FC = () => {
  // 状态管理
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const reactFlowInstance = useRef<ReactFlow | null>(null);

  // 处理新边连接
  const onConnect = useCallback(
    (params: Connection) => {
      // 连线校验逻辑
      const sourceNode = nodes.find(node => node.id === params.source);
      const targetNode = nodes.find(node => node.id === params.target);

      // 规则1: 开始节点只能连出，不能连入
      if (targetNode?.type === 'start') {
        console.log('错误：开始节点不能作为连线目标');
        return;
      }

      // 规则2: 只能从源节点的输出连接到目标节点的输入
      if (params.sourceHandle && params.sourceHandle.startsWith('input')) {
        console.log('错误：不能从输入口连接到其他节点');
        return;
      }

      if (params.targetHandle && params.targetHandle.startsWith('output')) {
        console.log('错误：不能连接到输出口');
        return;
      }

      // 验证通过，添加边
      setEdges((eds) => addEdge(params, eds));
    },
    [setEdges, nodes]
  );

  // 处理节点选择
  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      setSelectedNode(node);
    },
    []
  );

  // 处理画布点击（取消选择）
  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  // 处理拖拽添加节点
  const onDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  // 处理节点放置
  const onDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      if (!reactFlowBounds || !reactFlowInstance.current) return;

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const position = reactFlowInstance.current.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      // 根据节点类型设置默认数据
      let defaultData = { label: `${type} node` };
      if (type === 'llm') {
        defaultData = { 
          label: 'LLM节点',
          model: 'gpt-3.5-turbo',
          temperature: 0.7,
          maxTokens: 2000
        };
      } else if (type === 'condition') {
        defaultData = { 
          label: '条件判断',
          condition: '未设置条件'
        };
      } else if (type === 'start') {
        defaultData = { 
          label: '开始节点'
        };
      }

      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: defaultData,
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );

  // 处理节点属性更新
  const updateNodeData = useCallback(
    (nodeId: string, updates: any) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === nodeId) {
            return { ...node, data: { ...node.data, ...updates } };
          }
          return node;
        })
      );
    },
    [setNodes]
  );

  return (
    <PageContainer title="Dify Flow Builder">
      <div className="dify-container">
        {/* 左侧组件库 */}
        <div className="left-panel">
          <h3>组件库</h3>
          <div className="node-library">
            <div
              className="node-item"
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData('application/reactflow', 'start');
                event.dataTransfer.effectAllowed = 'move';
              }}
            >
              <div className="node-icon start">开始</div>
              <div className="node-name">开始节点</div>
            </div>

            <div
              className="node-item"
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData('application/reactflow', 'llm');
                event.dataTransfer.effectAllowed = 'move';
              }}
            >
              <div className="node-icon llm">LLM</div>
              <div className="node-name">LLM节点</div>
            </div>

            <div
              className="node-item"
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData('application/reactflow', 'condition');
                event.dataTransfer.effectAllowed = 'move';
              }}
            >
              <div className="node-icon condition">条件</div>
              <div className="node-name">条件判断</div>
            </div>
          </div>
        </div>

        {/* 中间画布区域 */}
        <div className="center-panel" ref={reactFlowWrapper}>
          <ReactFlowProvider>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onInit={(instance) => {
                reactFlowInstance.current = instance;
              }}
              onNodeClick={onNodeClick}
              onPaneClick={onPaneClick}
              onDrop={onDrop}
              onDragOver={onDragOver}
              nodeTypes={nodeTypes}
              fitView
            >
              <Background color="#aaa" gap={16} />
              <Controls />
              <MiniMap
                nodeStrokeWidth={3}
                zoomable
                pannable
                style={{ backgroundColor: '#f5f5f5' }}
              />
            </ReactFlow>
          </ReactFlowProvider>
        </div>

        {/* 右侧属性面板 */}
        <div className="right-panel">
          <h3>属性配置</h3>
          {selectedNode ? (
            <div className="node-properties">
              <div className="property-group">
                <label>节点类型：</label>
                <span>{selectedNode.type}</span>
              </div>
              <div className="property-group">
                <label>节点ID：</label>
                <span>{selectedNode.id}</span>
              </div>
              <div className="property-group">
                <label>位置：</label>
                <span>x: {Math.round(selectedNode.position.x)}, y: {Math.round(selectedNode.position.y)}</span>
              </div>

              {/* 根据节点类型渲染特定属性 */}
              {selectedNode.type === 'llm' && (
                <div className="node-specific-properties">
                  <h4>LLM参数配置</h4>
                  <div className="property-group">
                    <label>模型：</label>
                    <input
                      type="text"
                      value={selectedNode.data.model || 'gpt-3.5-turbo'}
                      onChange={(e) => updateNodeData(selectedNode.id, { model: e.target.value })}
                    />
                  </div>
                  <div className="property-group">
                    <label>温度：</label>
                    <input
                      type="number"
                      min="0"
                      max="1"
                      step="0.1"
                      value={selectedNode.data.temperature || 0.7}
                      onChange={(e) => updateNodeData(selectedNode.id, { temperature: parseFloat(e.target.value) })}
                    />
                  </div>
                  <div className="property-group">
                    <label>最大令牌数：</label>
                    <input
                      type="number"
                      min="1"
                      value={selectedNode.data.maxTokens || 2000}
                      onChange={(e) => updateNodeData(selectedNode.id, { maxTokens: parseInt(e.target.value) })}
                    />
                  </div>
                </div>
              )}

              {selectedNode.type === 'condition' && (
                <div className="node-specific-properties">
                  <h4>条件配置</h4>
                  <div className="property-group">
                    <label>条件表达式：</label>
                    <textarea
                      value={selectedNode.data.condition || '未设置条件'}
                      onChange={(e) => updateNodeData(selectedNode.id, { condition: e.target.value })}
                      rows={4}
                    />
                  </div>
                </div>
              )}

              {selectedNode.type === 'start' && (
                <div className="node-specific-properties">
                  <h4>开始节点配置</h4>
                  <div className="property-group">
                    <label>描述：</label>
                    <input
                      type="text"
                      value={selectedNode.data.label || '流程起始点'}
                      onChange={(e) => updateNodeData(selectedNode.id, { label: e.target.value })}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="no-selection">
              请选择一个节点进行配置
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
};

export default Dify;
