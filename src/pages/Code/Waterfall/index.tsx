import React, { useState, useEffect, useRef } from 'react';
import { PageContainer } from '@ant-design/pro-components';
import './index.less';

// 定义瀑布流项类型
interface WaterfallItem {
  id: number;
  height: number; // 等宽瀑布流中，高度是变化的
  content: string; // 内容
}

const WaterfallPage: React.FC = () => {
  // 瀑布流容器引用
  const containerRef = useRef<HTMLDivElement>(null);
  // 瀑布流项引用
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  // 列数
  const [columnCount, setColumnCount] = useState(3);
  // 间隙大小
  const gap = 20;
  // 项宽度
  const [itemWidth, setItemWidth] = useState(200);
  // 列高度数组
  const columnHeights = useRef<number[]>([]);
  // 瀑布流数据
  const [items, setItems] = useState<WaterfallItem[]>([]);

  // 生成模拟数据
  const generateMockData = () => {
    const mockData: WaterfallItem[] = [];
    for (let i = 0; i < 50; i++) {
      // 随机高度，模拟内容高度不同的情况
      const height = Math.floor(Math.random() * 200) + 100;
      mockData.push({
        id: i,
        height,
        content: `Item ${i + 1}`,
      });
    }
    return mockData;
  };

  // 初始化数据
  useEffect(() => {
    const data = generateMockData();
    setItems(data);
  }, []);

  // 计算列数和项宽度
  useEffect(() => {
    const calculateColumnCount = () => {
      if (!containerRef.current) return;
      
      const containerWidth = containerRef.current.clientWidth;
      // 根据容器的宽度计算最大列数：Math.floor((容器宽度 + 间隙) / (项宽度 + 间隙))
      const maxColumnCount = Math.max(1, Math.floor((containerWidth + gap) / (200 + gap)));
      setColumnCount(maxColumnCount);
      
      // 重新计算每个项目实际项宽度：(容器宽度 - (列数 - 1) * 间隙) / 列数
      const actualItemWidth = (containerWidth - (maxColumnCount - 1) * gap) / maxColumnCount;
      setItemWidth(actualItemWidth);
    };

    calculateColumnCount();
    window.addEventListener('resize', calculateColumnCount);
    return () => {
      window.removeEventListener('resize', calculateColumnCount);
    };
  }, [gap]);

  // 瀑布流布局
  useEffect(() => {
    if (!containerRef.current || items.length === 0) return;

    // 1. 初始化列高度数组
    columnHeights.current = new Array(columnCount).fill(0);

    // 2. 循环定位每个元素
    items.forEach((item, index) => {
      const itemElement = itemRefs.current[index];
      if (!itemElement) return;

      if (columnCount === 1) {
        // 特殊情况：单列布局
        itemElement.style.position = 'absolute';
        // 直接定位在上一行的底部
        itemElement.style.top = `${index * (item.height + gap)}px`;
        itemElement.style.left = '0px';
        // 每一项都是等宽的
        itemElement.style.width = `${itemWidth}px`;
        itemElement.style.height = `${item.height}px`;
      } else {
        // 3. 找出每行的最小高度列
        let minHeight = columnHeights.current[0];
        let minIndex = 0;
        for (let i = 1; i < columnCount; i++) {
          if (columnHeights.current[i] < minHeight) {
            minHeight = columnHeights.current[i];
            minIndex = i;
          }
        }

        // 4. 设置元素位置
        itemElement.style.position = 'absolute';
        itemElement.style.top = `${minHeight}px`;
        itemElement.style.left = `${minIndex * (itemWidth + gap)}px`;
        itemElement.style.width = `${itemWidth}px`;
        itemElement.style.height = `${item.height}px`;

        // 5. 更新列高度
        columnHeights.current[minIndex] += item.height + gap;
      }
    });

    // 6. 更新容器高度为最高列的高度
    if (containerRef.current) {
      const maxHeight = Math.max(...columnHeights.current);
      containerRef.current.style.height = `${maxHeight}px`;
    }
  }, [items, columnCount, itemWidth, gap]);

  return (
    <PageContainer title="等宽瀑布流布局示例">
      <div className="waterfall-demo">
        <p>根据页面宽度动态调整列数，内容自动排列到高度最小的列下方</p>
        
        {/* 瀑布流容器 */}
        <div ref={containerRef} className="waterfall-container">
          {/* 瀑布流项 */}
          {items.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => (itemRefs.current[index] = el)}
              className="waterfall-item"
            >
              <div className="waterfall-item-content">
                <div className="waterfall-item-header">
                  {item.content}
                </div>
                <div className="waterfall-item-body">
                  <p>高度: {item.height}px</p>
                  <p>列数: {columnCount}</p>
                  <p>项宽度: {Math.round(itemWidth)}px</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageContainer>
  );
};

export default WaterfallPage;
