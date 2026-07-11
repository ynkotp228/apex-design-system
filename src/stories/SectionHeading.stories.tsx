import type { Meta, StoryObj } from "@storybook/react-vite";
import { SectionHeading } from "../components/SectionHeading";

const meta = {
  title: "Components/SectionHeading",
  component: SectionHeading,
  tags: ["autodocs"],
  args: {
    eyebrow: "Про нас",
    title: "Ми і наша філософія",
  },
} satisfies Meta<typeof SectionHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Centered: Story = {};

export const WithDescription: Story = {
  args: {
    eyebrow: "FAQ",
    title: "Найпоширеніші запитання",
    description: "Зібрали відповіді на питання, які нам ставлять найчастіше.",
  },
};

export const LeftAligned: Story = {
  args: { align: "left", eyebrow: "Послуги", title: "Що ми пропонуємо" },
};
