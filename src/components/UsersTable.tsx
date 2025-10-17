import { Table, Avatar, Group, Text, Anchor } from '@mantine/core';
import { Link } from 'react-router-dom';
import type { DisplayUser } from '../types/user';

interface UsersTableProps {
  users: DisplayUser[];
}

export const UsersTable = ({ users }: UsersTableProps) => {
  const rows = users.map((user) => (
    <Table.Tr key={user.id}>
      <Table.Td>
        <Anchor component={Link} to={`/users/${user.id}`} fw={500}>
          {user.id}
        </Anchor>
      </Table.Td>
      <Table.Td>
        <Group gap="sm">
          <Avatar src={user.avatar} size={40} radius="xl" />
          <Text size="sm" fw={500}>
            {user.first_name}
          </Text>
        </Group>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{user.last_name}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm" c="dimmed">
          {user.email}
        </Text>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Table striped highlightOnHover withTableBorder withColumnBorders>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>ID</Table.Th>
          <Table.Th>First Name</Table.Th>
          <Table.Th>Last Name</Table.Th>
          <Table.Th>Email</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>{rows}</Table.Tbody>
    </Table>
  );
};

