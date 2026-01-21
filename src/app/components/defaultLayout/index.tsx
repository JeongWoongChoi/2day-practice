'use client'

import { Layout, Menu, MenuProps } from "antd";
import { Footer, Header } from "antd/es/layout/layout";
const { Sider, Content } = Layout;
import styles from './index.module.css';
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const selectedKeys = pathname ? [pathname] : ['/pages/home'];

  const items: MenuProps['items'] = [
    {
      key: '/pages/home',
      label: (
        <label>
          <Link
            href="/pages/home"
          >
            Home
          </Link>
        </label>
      ),
    },
    {
      key: '/pages/dashboard',
      label: (
        <label>
          <Link
            href="/pages/dashboard"
          >
            Dashboard
          </Link>
        </label>
      ),
    },
  ];

  return (
    <Layout>
      <Sider width={250} className={styles.sider}>
        <div className={styles.logo} />
        <Menu style={{ height: '100vh', overflowY: 'unset' }} theme="dark" mode="inline" selectedKeys={selectedKeys} items={items} />
      </Sider>
      <Layout>
        <Header />
        <Layout style={{ overflow: 'auto' }}>
          <Content className={styles.content}>{children}</Content>
        </Layout>
        <Footer className={styles.footer}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
      </Layout>
    </Layout>
  )
}