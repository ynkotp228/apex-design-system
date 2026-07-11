import type { Meta, StoryObj } from "@storybook/react-vite";
import { FeatureCard } from "../components/FeatureCard";
import { featureImage } from "./placeholders";

const meta = {
  title: "Components/FeatureCard",
  component: FeatureCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-sm">
        <Story />
      </div>
    ),
  ],
  args: {
    title: "Сертифіковані матеріали",
    description:
      "Працюємо лише з перевіреними складами провідних європейських брендів із гарантією.",
    imageSrc: featureImage,
    imageAlt: "Обладнання студії детейлінгу",
  },
} satisfies Meta<typeof FeatureCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const GradientFallback: Story = { args: { imageSrc: undefined } };
