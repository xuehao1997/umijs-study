import React, { useEffect, useRef, useState } from 'react';
import { PageContainer } from '@ant-design/pro-components';
import './index.less';

const RAFDemo: React.FC = () => {
  // 动画状态控制
  const [isAnimating, setIsAnimating] = useState(false);
  
  // 左侧 rAF 动画相关
  const rafCanvasRef = useRef<HTMLCanvasElement>(null);
  const rafIdRef = useRef<number | null>(null);
  const rafPositionRef = useRef(0);
  const rafDirectionRef = useRef(1);
  
  // 右侧 setTimeout 动画相关
  const timeoutCanvasRef = useRef<HTMLCanvasElement>(null);
  const timeoutIdRef = useRef<number | null>(null);
  const timeoutPositionRef = useRef(0);
  const timeoutDirectionRef = useRef(1);
  
  // 动画持续时间（毫秒）
  const animationDuration = 3000;
  // 动画距离
  const animationDistance = 200;
  // setTimeout 间隔
  const timeoutInterval = 16; // 约 60fps

  // 初始化画布
  const initCanvas = (canvas: HTMLCanvasElement | null) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // 清除画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 绘制背景
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制参考线
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(20, 100);
    ctx.lineTo(canvas.width - 20, 100);
    ctx.stroke();
    
    // 绘制起点和终点标记
    ctx.fillStyle = '#999';
    ctx.font = '12px Arial';
    ctx.fillText('起点', 20, 80);
    ctx.fillText('终点', canvas.width - 40, 80);
  };

  // 绘制动画元素
  const drawElement = (canvas: HTMLCanvasElement | null, position: number) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // 重绘背景和参考线
    initCanvas(canvas);
    
    // 绘制移动的小球
    const ballX = 20 + position;
    const ballY = 100;
    const ballRadius = 15;
    
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#1890ff';
    ctx.fill();
    ctx.strokeStyle = '#096dd9';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // 绘制文字
    ctx.fillStyle = '#333';
    ctx.font = '14px Arial';
    ctx.fillText(`位置: ${Math.round(position)}px`, ballX - 30, ballY - 25);
  };

  // 左侧：requestAnimationFrame 动画
  const startRAFAnimation = () => {
    if (!rafCanvasRef.current) return;
    
    const canvas = rafCanvasRef.current;
    const startTime = performance.now();
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / animationDuration, 1);
      
      // 使用正弦函数实现平滑的来回运动
      const normalizedProgress = (progress * Math.PI * 2) % (Math.PI * 2);
      rafPositionRef.current = (Math.sin(normalizedProgress) + 1) / 2 * animationDistance;
      
      drawElement(canvas, rafPositionRef.current);
      
      if (isAnimating) {
        rafIdRef.current = requestAnimationFrame(animate);
      }
    };
    
    rafIdRef.current = requestAnimationFrame(animate);
  };

  // 右侧：setTimeout 动画
  const startTimeoutAnimation = () => {
    if (!timeoutCanvasRef.current) return;
    
    const canvas = timeoutCanvasRef.current;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / animationDuration, 1);
      
      // 使用正弦函数实现平滑的来回运动
      const normalizedProgress = (progress * Math.PI * 2) % (Math.PI * 2);
      timeoutPositionRef.current = (Math.sin(normalizedProgress) + 1) / 2 * animationDistance;
      
      drawElement(canvas, timeoutPositionRef.current);
      
      if (isAnimating) {
        timeoutIdRef.current = window.setTimeout(animate, timeoutInterval);
      }
    };
    
    timeoutIdRef.current = window.setTimeout(animate, timeoutInterval);
  };

  // 开始/停止动画
  const toggleAnimation = () => {
    setIsAnimating(!isAnimating);
  };

  // 动画控制
  useEffect(() => {
    if (isAnimating) {
      startRAFAnimation();
      startTimeoutAnimation();
    } else {
      // 停止动画
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (timeoutIdRef.current !== null) {
        clearTimeout(timeoutIdRef.current);
        timeoutIdRef.current = null;
      }
    }
    
    return () => {
      // 组件卸载时清理动画
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      if (timeoutIdRef.current !== null) {
        clearTimeout(timeoutIdRef.current);
      }
    };
  }, [isAnimating]);

  // 初始化画布
  useEffect(() => {
    initCanvas(rafCanvasRef.current);
    initCanvas(timeoutCanvasRef.current);
  }, []);

  return (
    <PageContainer title="rAF vs setTimeout 动画对比">
      <div className="raf-demo-container">
        <div className="demo-info">
          <h2>requestAnimationFrame vs setTimeout 动画对比</h2>
          <p>左侧使用 requestAnimationFrame，右侧使用 setTimeout (16ms 间隔)</p>
          <p>两种方式都尝试实现 60fps 的平滑动画效果</p>
          <button 
            className={`animate-button ${isAnimating ? 'stop' : 'start'}`}
            onClick={toggleAnimation}
          >
            {isAnimating ? '停止动画' : '开始动画'}
          </button>
        </div>
        
        <div className="demo-content">
          {/* 左侧：requestAnimationFrame 动画 */}
          <div className="demo-column">
            <h3>requestAnimationFrame</h3>
            <p className="description">浏览器优化的动画 API，与浏览器刷新频率同步</p>
            <canvas 
              ref={rafCanvasRef} 
              width={300} 
              height={200} 
              className="animation-canvas"
            />
            <div className="advantages">
              <h4>优点：</h4>
              <ul>
                <li>与浏览器刷新频率同步 (通常 60fps)</li>
                <li>浏览器自动优化性能</li>
                <li>页面不可见时自动暂停</li>
                <li>动画更平滑</li>
              </ul>
            </div>
          </div>
          
          {/* 右侧：setTimeout 动画 */}
          <div className="demo-column">
            <h3>setTimeout (16ms)</h3>
            <p className="description">固定时间间隔的定时器，尝试模拟 60fps</p>
            <canvas 
              ref={timeoutCanvasRef} 
              width={300} 
              height={200} 
              className="animation-canvas"
            />
            <div className="advantages">
              <h4>缺点：</h4>
              <ul>
                <li>不与浏览器刷新频率同步</li>
                <li>可能导致丢帧或卡顿</li>
                <li>页面不可见时仍继续执行</li>
                <li>性能消耗较大</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};

export default RAFDemo;
