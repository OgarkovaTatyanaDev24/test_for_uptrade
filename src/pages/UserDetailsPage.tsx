import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Button, Group, Box, Card, Avatar, Text, Stack, Center } from '@mantine/core';
import { IconArrowLeft, IconMail, IconUser } from '@tabler/icons-react';
import { useUser } from '../hooks/useUser';
import { EditUserModal } from '../components/EditUserModal';

export const UserDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const { data, isLoading, isError, refetch } = useUser(id!);

  const handleBack = () => {
    navigate('/');
  };

  const handleEdit = () => {
    setIsEditModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsEditModalOpen(false);
  };

  if (isLoading) {
    return (
      <Container size="sm" py="xl">
        <Center style={{ minHeight: '60vh' }}>
          <Text size="lg">Загрузка...</Text>
        </Center>
      </Container>
    );
  }

  if (isError || !data) {
    return (
      <Container size="sm" py="xl">
        <Center style={{ minHeight: '60vh' }}>
          <Stack align="center" gap="md">
            <Text size="lg" c="red">Пользователь не найден</Text>
            <Button onClick={() => refetch()} variant="light">
              Попробовать снова
            </Button>
          </Stack>
        </Center>
      </Container>
    );
  }

  const user = data.data;

  return (
    <Box py="xl">
      <Container size="sm">
        <Group mb="xl">
          <Button
            variant="subtle"
            leftSection={<IconArrowLeft size={18} />}
            onClick={handleBack}
          >
            Назад к списку
          </Button>
        </Group>

        <Card shadow="md" padding="xl" radius="md" withBorder>
          <Stack gap="lg" align="center">
            <Avatar src={user.avatar} size={120} radius={120} />
            
            <Stack gap="xs" align="center">
              <Text size="xl" fw={700}>
                {user.first_name} {user.last_name}
              </Text>
              <Text size="sm" c="dimmed">
                ID: {user.id}
              </Text>
            </Stack>

            <Stack gap="md" style={{ width: '100%' }}>
              <Group gap="sm">
                <IconUser size={20} />
                <Text size="md">
                  {user.first_name} {user.last_name}
                </Text>
              </Group>

              <Group gap="sm">
                <IconMail size={20} />
                <Text size="md">{user.email}</Text>
              </Group>
            </Stack>

            <Button onClick={handleEdit} fullWidth size="md" variant="filled">
              Редактировать
            </Button>
          </Stack>
        </Card>

        <EditUserModal
          opened={isEditModalOpen}
          onClose={handleCloseModal}
          user={user}
        />
      </Container>
    </Box>
  );
};

