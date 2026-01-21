'use client'

import { Input, Table } from 'antd';
import styles from './index.module.css';
import { useState } from 'react';

export default function DashboardPage() {
  const [searchValue, setSearchValue] = useState('');

  const dataSource = [
    {
      boardId: '1',
      name: 'Dashboard1',
      createId: 'user1',
      createDate: '2026-02-01',
    },
    {
      boardId: '2',
      name: 'Dashboard2',
      createId: 'user2',
      createDate: '2026-02-02',
    },
    {
      boardId: '3',
      name: 'Dashboard3',
      createId: 'user3',
      createDate: '2026-02-03',
    },
    {
      boardId: '4',
      name: 'Dashboard4',
      createId: 'user3',
      createDate: '2026-02-03',
    },
    {
      boardId: '5',
      name: 'Dashboard5',
      createId: 'user5',
      createDate: '2026-02-01',
    },
    {
      boardId: '6',
      name: 'Dashboard6',
      createId: 'user6',
      createDate: '2026-02-02',
    },
    {
      boardId: '7',
      name: 'Dashboard7',
      createId: 'user7',
      createDate: '2026-02-03',
    },
    {
      boardId: '8',
      name: 'Dashboard8',
      createId: 'user8',
      createDate: '2026-02-03',
    },
    {
      boardId: '9',
      name: 'Dashboard9',
      createId: 'user9',
      createDate: '2026-02-03',
    },
    {
      boardId: '10',
      name: 'Dashboard10',
      createId: 'user10',
      createDate: '2026-02-03',
    },
    {
      boardId: '11',
      name: 'Dashboard11',
      createId: 'user11',
      createDate: '2026-02-03',
    },
    {
      boardId: '12',
      name: 'Dashboard12',
      createId: 'user12',
      createDate: '2026-02-03',
    },
  ];

  const columns = [
    {
      title: 'Board ID',
      dataIndex: 'boardId',
      key: 'boardId',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Creator',
      dataIndex: 'createId',
      key: 'createId',
    },
    {
      title: 'Create Date',
      dataIndex: 'createDate',
      key: 'createDate',
    },
  ];

  const filteredDataSource = dataSource.filter((item) => item.name.toLowerCase().includes(searchValue.toLowerCase()));

  return (
    <div className={styles.rootContainer}>
      <p className={styles.title}>Dashboard</p>
      <Input.Search style={{ width: '400px' }} placeholder="Search Name"
        onSearch={(value: any) => setSearchValue(value)}
        enterButton
      />
      <Table dataSource={filteredDataSource} columns={columns}
        pagination={{
          pageSizeOptions: [10, 20, 30],
          showSizeChanger: true,
          showTotal: (total, range) => `Total ${total} items`,
        }}
      />
    </div>
  )
}