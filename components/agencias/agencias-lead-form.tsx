import { FormHeader, LeadForm, PhoneField, SelectField, TextField } from "@/components/vsl/form-fields";

export const AGENCIAS_FORM_TITLE_ID = "agencias-form-title";

// Aplicação da /agencias (campos do HTML de referência)
export function AgenciasLeadForm() {
  return (
    <>
      <FormHeader
        id={AGENCIAS_FORM_TITLE_ID}
        title="Aplicação para a"
        highlight="primeira turma"
        text="Conte como a sua agência opera hoje. É com essas respostas que a gente decide se a reunião faz sentido."
      />
      <LeadForm thankYouPath="/agencias/obrigado" submitLabel="Enviar aplicação">
        <TextField label="Nome completo" required name="nome" autoComplete="name" placeholder="Seu nome" />
        <TextField label="Nome da agência" required name="agencia" autoComplete="organization" placeholder="Ex.: Agência Norte" />
        <PhoneField />
        <TextField label="Site ou Instagram" required name="site" autoComplete="off" placeholder="@suaagencia ou site" />
        <SelectField label="Clientes ativos hoje" name="clientes" options={["1 a 10", "11 a 30", "31 a 60", "Mais de 60"]} />
        <SelectField
          label="Nicho principal"
          name="nicho"
          options={["Food service", "Saúde", "Imobiliário", "Educação", "Serviços locais", "Outro"]}
        />
        <SelectField
          label="Faturamento mensal"
          name="faturamento"
          options={["Até R$20 mil", "R$20–50 mil", "R$50–100 mil", "Acima de R$100 mil"]}
        />
        <SelectField
          label="Já usa IA na entrega?"
          name="ia"
          options={["Não", "Uso ferramentas soltas", "Tenho processo com IA"]}
        />
        <TextField
          label="Melhor dia e horário para a reunião"
          className="sm:col-span-2"
          required
          name="horario"
          placeholder="Ex.: terça à tarde"
        />
      </LeadForm>
    </>
  );
}
