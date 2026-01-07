import React from "react";
import { Handle, Position, NodeProps } from "reactflow";

const LLMNode: React.FC<NodeProps> = ({ data }) => {
  return (
    <div className="llm-node">
      {/* 输入口 */}
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        style={{ left: -5 }}
      />
      <div className="node-header">��� LLM节点</div>
      <div className="node-content">
        <div className="node-field">
          <label>模型:</label>
          <div>{data.model || "gpt-3.5-turbo"}</div>
        </div>
        <div className="node-field">
          <label>温度:</label>
          <div>{data.temperature || 0.7}</div>
        </div>
      </div>
      {/* 输出口 */}
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        style={{ right: -5 }}
      />
    </div>
  );
};

export default LLMNode;
