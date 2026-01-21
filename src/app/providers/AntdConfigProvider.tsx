'use client';

import { ConfigProvider, ThemeConfig } from 'antd';
import { AntdRegistry } from '@ant-design/nextjs-registry';

export default function AntdConfigProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AntdRegistry>
      <ConfigProvider theme={theme}>{children}</ConfigProvider>
    </AntdRegistry>
  );
}

const theme: ThemeConfig = {
  token: {
  },
  components: {
    Layout: { headerBg: 'white', footerBg: 'white' },
    Menu: {
    },
    Breadcrumb: {
    },
    Table: {
    },
  },
};
