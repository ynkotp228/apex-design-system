import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../components/Badge";

const meta = {
  title: "Components/Badge",
  component: Badge,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { children: "~6 год" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Text: Story = { args: { children: "Популярне" } };
