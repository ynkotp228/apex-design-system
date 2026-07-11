import type { Meta, StoryObj } from "@storybook/react-vite";
import { Hero } from "../components/Hero";
import { Button } from "../components/Button";
import { heroImage } from "./placeholders";

const meta = {
  title: "Sections/Hero",
  component: Hero,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  args: {
    eyebrow: "Детейлінг-студія у Львові",
    title: "Apex Detailing",
    subtitle: "Естетика вашого авто, захищена технологіями.",
    description:
      "Професійний детейлінг, захист лакофарбового покриття плівками та нанокерамікою. Працюємо за стандартами європейських студій із сертифікованими матеріалами.",
    imageSrc: heroImage,
    imageAlt: "Два блискучих автомобілі у нашому сервісі",
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const GradientBackground: Story = { args: { imageSrc: undefined } };

export const CustomActions: Story = {
  args: {
    actions: (
      <Button href="#contacts" variant="primary">
        Записатися зараз
      </Button>
    ),
  },
};
