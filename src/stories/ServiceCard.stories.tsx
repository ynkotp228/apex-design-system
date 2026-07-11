import type { Meta, StoryObj } from "@storybook/react-vite";
import { ServiceCard } from "../components/ServiceCard";
import { serviceImage } from "./placeholders";

const meta = {
  title: "Components/ServiceCard",
  component: ServiceCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-3xl">
        <Story />
      </div>
    ),
  ],
  args: {
    title: "Нанесення нанокераміки 9H",
    imageSrc: serviceImage,
    imageAlt: "Нанесення кераміки на кузов",
    price: "від 6 500 ₴",
    duration: "~8 год",
    shortDesc:
      "Стійкий молекулярний захист лаку від реагентів, УФ та бруду з екстремальним блиском.",
    features: [
      "Багатоетапна мийка та декантамінація кузова",
      "Знежирення поверхні перед нанесенням складу",
      "Нанесення 2 шарів нанокераміки 9H",
      "Сушка інфрачервоними лампами",
    ],
  },
} satisfies Meta<typeof ServiceCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};

export const Expanded: Story = { args: { defaultOpen: true } };

export const Reversed: Story = { args: { reverse: true } };
