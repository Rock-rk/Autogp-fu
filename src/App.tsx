import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Alert, Button } from 'antd';
import './App.scss';
import TopBar from '@/components/TopBar'

type GlobalErrorItem = {
  timestamp: string;
  stage?: string;
  stepName?: string;
  method?: string;
  url?: string;
  status?: number;
  message?: string;
};

function App() {
  const [errors, setErrors] = useState<GlobalErrorItem[]>([]);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<GlobalErrorItem>;
      const detail = customEvent.detail || { timestamp: new Date().toISOString(), message: 'Unknown error' };
      setErrors(prev => [detail, ...prev].slice(0, 20));
    };
    window.addEventListener('app-request-error', handler);
    return () => {
      window.removeEventListener('app-request-error', handler);
    };
  }, []);

  return (
    <div className="mainApp">
      <div>
        <TopBar />
      </div>
      {visible && errors.length > 0 && (
        <div className="global-error-panel">
          <div className="global-error-panel-header">
            <span>错误追踪面板（最近20条）</span>
            <Button size="small" onClick={() => setErrors([])}>清空</Button>
          </div>
          {errors.map((item, index) => (
            <Alert
              key={`${item.timestamp}-${index}`}
              type="error"
              showIcon
              message={`${item.stepName || '未知步骤'} ${item.status ? `(HTTP ${item.status})` : ''}`.trim()}
              description={`${item.message || 'Unknown error'} | ${item.timestamp}`}
              className="global-error-item"
            />
          ))}
          <Button size="small" onClick={() => setVisible(false)}>隐藏面板</Button>
        </div>
      )}
      <Outlet />
    </div>
  );
}

export default App;
