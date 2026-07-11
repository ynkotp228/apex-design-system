import type { Meta, StoryObj } from "@storybook/react-vite";
import { ContactForm } from "../components/ContactForm";

const meta = {
  title: "Sections/ContactForm",
  component: ContactForm,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <section className="bg-clinic-200 py-20 sm:py-24">
        <div className="container-x">
          <Story />
        </div>
      </section>
    ),
  ],
} satisfies Meta<typeof ContactForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CustomCopy: Story = {
  args: {
    eyebrow: "Запис онлайн",
    title: "Готові довірити нам своє авто?",
    description: "Заповніть форму — і майстер зателефонує впродовж 15 хвилин.",
    submitLabel: "Записатися",
  },
};
