import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextField } from "../components/TextField";

const meta = {
  title: "Components/Forms/TextField",
  component: TextField,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-md">
        <Story />
      </div>
    ),
  ],
  args: { label: "Ваше ім'я", name: "name", placeholder: "Мінімум 2 символи" },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  args: { label: "Ваш телефон", name: "tel", type: "tel", placeholder: "+380XXXXXXXXX" },
};

export const Multiline: Story = {
  args: {
    label: "Введіть марку автомобіля",
    name: "message",
    multiline: true,
    placeholder: "BMW M4 2023 / Audi Q7 2021",
  },
};

export const WithError: Story = {
  args: {
    label: "Ваш телефон",
    name: "tel",
    type: "tel",
    defaultValue: "12345",
    error: "Невірний формат. Введіть +380XXXXXXXXX (12 цифр).",
  },
};
