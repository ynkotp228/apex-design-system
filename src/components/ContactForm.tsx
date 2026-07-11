import { SectionHeading } from "./SectionHeading";
import { TextField } from "./TextField";
import { SelectField, type SelectOption } from "./SelectField";

const defaultServices: SelectOption[] = [
  { value: "Comprehensive bodywork polishing", label: "Комплексне полірування кузова" },
  { value: "Application of 9H nanoceramics", label: "Нанесення нанокераміки 9H" },
  { value: "Stone chip protection film (Full protection)", label: "Антигравійна плівка (Повний захист)" },
  { value: "Stone chip protection film (Partial protection)", label: "Антигравійна плівка (Зона ризику)" },
  { value: "Deep interior cleaning", label: "Глибока хімчистка салону" },
  { value: "Pre-sale preparation", label: "Передпродажна підготовка" },
  { value: "I need advice from a professional", label: "Потрібна консультація майстра" },
];

export interface ContactFormProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  /** Form POST endpoint (e.g. a Formspree URL). */
  action?: string;
  submitLabel?: string;
  services?: SelectOption[];
}

/**
 * Contact / booking form card: section heading + name, phone, car model,
 * service select, and a full-width submit button. Presentational — wire up
 * `action` (or intercept `onSubmit`) in the host app.
 */
export function ContactForm({
  eyebrow = "Зворотний зв'язок",
  title = "Маєте запитання?",
  description = "Залиште свої контакти — і ми зв'яжемося з вами найближчим часом.",
  action,
  submitLabel = "Надіслати",
  services = defaultServices,
}: ContactFormProps) {
  return (
    <div className="mx-auto max-w-2xl">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />

      <form
        action={action}
        method="POST"
        className="mt-10 rounded-lg border border-carbon-900/10 bg-clinic-50 p-6 shadow-lg sm:p-8"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Ваше ім'я" name="name" placeholder="Мінімум 2 символи" required />
          <TextField
            label="Ваш телефон"
            name="tel"
            type="tel"
            placeholder="+380XXXXXXXXX"
            required
          />
          <TextField
            label="Введіть марку автомобіля"
            name="message"
            multiline
            placeholder="BMW M4 2023 / Audi Q7 2021"
            required
            fullWidth
          />
          <SelectField
            label="Що саме вас цікавить?"
            name="option"
            placeholder="Оберіть послугу з списку"
            options={services}
            required
            fullWidth
          />
        </div>

        <button type="submit" className="btn-primary mt-6 w-full">
          {submitLabel}
        </button>
      </form>
    </div>
  );
}
