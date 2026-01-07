import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

const ConditionNode: React.FC<NodeProps> = ({ data }) => {
  return (
    <div className="condition-node">
      {/* 输入口 */}
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        style={{ left: -5 }}
      />
      <div className="node-header">��� 条件判断</div>
      <div className="node-content">
        <div className="node-field">
          <label>条件:</label>
          <div>{data.condition || '未设置条件'}</div>
        </div>
      </div>
      {/* 输出口 - 是分支 */}
      <Handle
        type="source"
        position={Position.Right}
        id="output-yes"
        style={{ right: -5, top: '30%' }}
      />
      {/* 输出口 - 否分支 */}
      <Handle
        type="source"
        position={Position.Right}
        id="output-no"
        style={{ right: -5, bottom: '30%' }}
      />
    </div>
  );
};

export default ConditionNode;
