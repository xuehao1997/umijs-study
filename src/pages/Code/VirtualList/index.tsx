import { useState, useRef, useEffect, useMemo } from 'react';

// 虚拟列表组件
const VirtualList = () => {
  // 1. 基础配置
  const ITEM_HEIGHT = 50;
  const TOTAL_COUNT = 100000;
  const containerRef = useRef(null);

  // 2. 状态管理
  const [scrollTop, setScrollTop] = useState(0);

  // 3. 生成10万条模拟数据（useMemo缓存，避免重复生成）
  const allData = useMemo(() => {
    return Array.from({ length: TOTAL_COUNT }, (_, index) => ({
      id: index,
      content: `虚拟列表数据-${index + 1}`
    }));
  }, []);

  // 4. 计算核心参数
  const totalHeight = TOTAL_COUNT * ITEM_HEIGHT;
  const startIndex = Math.floor(scrollTop / ITEM_HEIGHT);
  const visibleCount = useMemo(() => {
    if (!containerRef.current) return 10;
    return Math.ceil(containerRef?.current?.clientHeight / ITEM_HEIGHT) + 2;
  }, []);
  const endIndex = Math.min(startIndex + visibleCount, TOTAL_COUNT);
  const visibleData = allData.slice(startIndex, endIndex);
  const contentTop = startIndex * ITEM_HEIGHT;

  // 5. 滚动事件处理
  const handleScroll = () => {
    if (containerRef.current) {
      setScrollTop(containerRef.current.scrollTop);
    }
  };

  // 6. 初始化
  useEffect(() => {
    if (containerRef.current) {
      handleScroll();
    }
  }, []);

  return (
    <div 
      ref={containerRef}
      style={{
        width: '500px',
        height: '500px',
        border: '1px solid #e5e7eb',
        overflow: 'auto',
        position: 'relative'
      }}
      onScroll={handleScroll}
    >
      {/* 占位容器：撑起滚动条 */}
      <div style={{ height: `${totalHeight}px` }} className='place-div'></div>

      {/* 可视区域内容 */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          // 视觉上移动到
          transform: `translateY(${contentTop}px)`
        }}
      >
        {visibleData.map((item) => (
          <div 
            key={item.id}
            style={{
              height: `${ITEM_HEIGHT}px`,
              lineHeight: `${ITEM_HEIGHT}px`,
              padding: '0 16px',
              borderBottom: '1px solid #f0f0f0',
              boxSizing: 'border-box'
            }}
          >
            {item.id} - {item.content}
          </div>
        ))}
      </div>
    </div>
  );
};

export default VirtualList;