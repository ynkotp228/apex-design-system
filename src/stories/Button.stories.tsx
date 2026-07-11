import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../components/Button";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { children: "Онлайн запис" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "outline", "ghost"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: "primary" } };

export const Ghost: Story = { args: { variant: "ghost", children: "Послуги та прайс" } };

export const Outline: Story = {
  args: { variant: "outline", children: "Послуги та прайс" },
  parameters: { backgrounds: { default: "carbon" } },
};

export const AsLink: Story = {
  args: { variant: "primary", href: "#contacts", children: "Перейти до контактів" },
};

export const Disabled: Story = { args: { variant: "primary", disabled: true } };
