import Guide from '@/components/Guide';
import { trim } from '@/utils/format';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import styles from './index.less';
import { useLocalStorage } from '@/hooks/useLocalStorageState'
import { useEffect, useState } from 'react';
import { useThrottle } from '@/hooks/useThrottle';
import { useDebounce } from '@/hooks/useDebounce';

const HomePage: React.FC = () => {
  const { name } = useModel('global');
  const [cachedStorageValue, setCachedStorageValue] = useLocalStorage(
    'test-local-key',
    123456
  );
  useEffect(() => {
      setTimeout(() => {
        setCachedStorageValue(888);
      }, 1000);
    }, [])
    
  const [value, setValue] = useState<string>();
  const throttledValue = useThrottle(value, { wait: 1500 });
  const debouncedValue = useDebounce(value, { wait: 1500 });

    

  return (
    <PageContainer ghost>
      <div className={styles.container}>
        <Guide name={trim(name)} />
         <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="节流框"
        style={{ width: 280 }}
      />
      <p style={{ marginTop: 16 }}>throttledValue: {throttledValue}</p>
      <hr />
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="防抖框"
        style={{ width: 280 }}
      />
      <p style={{ marginTop: 16 }}>throttledValue: {debouncedValue}</p>
      </div>
    </PageContainer>
  );
};

export default HomePage;
