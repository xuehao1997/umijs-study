import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

const StartNode: React.FC<NodeProps> = ({ data }) => {
  return (
    <div className="start-node">
      {/* 只有输出口，没有输入口 */}
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        style={{ right: -5 }}
      />
      <div className="node-header">🔹 开始</div>
      <div className="node-content">
        {data.label || '流程起始点'}
      </div>
    </div>
  );
};

export default StartNode;