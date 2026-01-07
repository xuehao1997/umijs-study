import Guide from '@/components/Guide';
import { trim } from '@/utils/format';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import styles from './index.less';

const HomePage: React.FC = () => {
  const { name } = useModel('global');

   const handleClick = (e) => {
      console.log("%c Line:13 🥖 e.target.value", "color:#7f2b82", e.target);

      
    setTimeout(() => {
      console.log(e.target); // 正常工作！
    }, 1000);
  };
  
  return (
    <PageContainer ghost>
      <div className={styles.container} onClick={handleClick}>
        <Guide name={trim(name)} />
      </div>
    </PageContainer>
  );
};

export default HomePage;
