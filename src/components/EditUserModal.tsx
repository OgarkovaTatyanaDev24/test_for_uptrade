import { Modal, TextInput, Button, Stack } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useUpdateUser } from '../hooks/useUpdateUser';
import type { DisplayUser, UpdateUserData } from '../types/user';

interface EditUserModalProps {
  opened: boolean;
  onClose: () => void;
  user: DisplayUser;
}

export const EditUserModal = ({ opened, onClose, user }: EditUserModalProps) => {
  const { mutate: updateUser, isPending } = useUpdateUser(user.id.toString());

  const form = useForm<UpdateUserData>({
    initialValues: {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    },
    onValuesChange: () => {
      // Сброс ошибок при изменении значений
    },
    validate: {
      first_name: (value) => {
        if (!value || value.trim().length === 0) {
          return 'Имя обязательно для заполнения';
        }
        return null;
      },
      last_name: (value) => {
        if (!value || value.trim().length === 0) {
          return 'Фамилия обязательна для заполнения';
        }
        return null;
      },
      email: (value) => {
        if (!value || value.trim().length === 0) {
          return 'Email обязателен для заполнения';
        }
        if (!/^\S+@\S+\.\S+$/.test(value)) {
          return 'Введите корректный email';
        }
        return null;
      },
    },
  });

  const handleSubmit = (values: UpdateUserData) => {
    updateUser(values, {
      onSuccess: () => {
        notifications.show({
          title: 'Успех!',
          message: 'Данные пользователя успешно обновлены',
          color: 'green',
        });
        form.reset();
        onClose();
      },
      onError: (error) => {
        notifications.show({
          title: 'Ошибка!',
          message: error.message || 'Не удалось обновить данные пользователя',
          color: 'red',
        });
      },
    });
  };

  const handleClose = () => {
    form.reset();
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Редактировать пользователя"
      centered
      size="md"
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <TextInput
            label="Имя"
            placeholder="Введите имя"
            required
            {...form.getInputProps('first_name')}
          />

          <TextInput
            label="Фамилия"
            placeholder="Введите фамилию"
            required
            {...form.getInputProps('last_name')}
          />

          <TextInput
            label="Email"
            placeholder="Введите email"
            type="email"
            required
            {...form.getInputProps('email')}
          />

          <Button type="submit" fullWidth loading={isPending}>
            Сохранить
          </Button>
        </Stack>
      </form>
    </Modal>
  );
};

