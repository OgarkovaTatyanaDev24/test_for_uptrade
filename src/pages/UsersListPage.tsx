import { Container, Title, Pagination, Center, Stack, Text, Box, TextInput, Button } from '@mantine/core';
import { useSearchParams } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { IconSearch } from '@tabler/icons-react';
import { useUsers } from '../hooks/useUsers';
import { UsersTable } from '../components/UsersTable';

export const UsersListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;
  const [searchQuery, setSearchQuery] = useState('');

  const { data, isLoading, isError, refetch } = useUsers(currentPage);

  const handlePageChange = (page: number) => {
    setSearchParams({ page: page.toString() });
  };

  // Фильтрация пользователей по поисковому запросу
  const filteredUsers = useMemo(() => {
    if (!data?.data) return [];
    if (!searchQuery.trim()) return data.data;

    const query = searchQuery.toLowerCase();
    return data.data.filter(
      (user) =>
        user.first_name.toLowerCase().includes(query) ||
        user.last_name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.id.toString().includes(query)
    );
  }, [data?.data, searchQuery]);

  if (isLoading) {
    return (
      <Container size="md" py="xl">
        <Center style={{ minHeight: '60vh' }}>
          <Text size="lg">Загрузка...</Text>
        </Center>
      </Container>
    );
  }

  if (isError) {
    return (
      <Container size="md" py="xl">
        <Center style={{ minHeight: '60vh' }}>
          <Stack align="center" gap="md">
            <Text size="lg" c="red">Ошибка при загрузке данных</Text>
            <Button onClick={() => refetch()} variant="light">
              Попробовать снова
            </Button>
          </Stack>
        </Center>
      </Container>
    );
  }

  if (!data || data.data.length === 0) {
    return (
      <Container size="lg" py="xl">
        <Center style={{ minHeight: '400px' }}>
          <Stack align="center">
            <Text size="lg" c="dimmed">
              Пользователи не найдены
            </Text>
          </Stack>
        </Center>
      </Container>
    );
  }

  return (
    <Box py="xl">
      <Container size="md">
        <Stack gap="xl">
          <Title order={1} ta="center">Список пользователей</Title>
          
          <TextInput
            placeholder="Поиск по имени, фамилии, email или ID..."
            leftSection={<IconSearch size={16} />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.currentTarget.value)}
            size="md"
          />

          {filteredUsers.length === 0 ? (
            <Center style={{ minHeight: '200px' }}>
              <Text size="lg" c="dimmed">
                По запросу "{searchQuery}" ничего не найдено
              </Text>
            </Center>
          ) : (
            <UsersTable users={filteredUsers} />
          )}

          <Center>
            <Pagination
              total={data?.total_pages || 1}
              value={currentPage}
              onChange={handlePageChange}
              size="lg"
              withEdges
              disabled={isLoading}
            />
          </Center>
        </Stack>
      </Container>
    </Box>
  );
};

